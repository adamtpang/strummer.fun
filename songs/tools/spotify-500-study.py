"""Freeze a public reach ranking and collect linked listening references."""

import argparse
import csv
import json
import re
import time
import urllib.request
from concurrent.futures import ThreadPoolExecutor, as_completed
from datetime import datetime, timezone
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin, urlparse

SOURCE = "https://kworb.net/spotify/listeners.html"


class Tables(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.rows = []
        self.row = None
        self.cell = None
        self.text = []

    def handle_starttag(self, tag, attrs):
        if tag == "tr":
            self.row = []
        elif tag in ("td", "th") and self.row is not None:
            self.cell = {"text": "", "links": []}
        elif tag == "a" and self.cell is not None:
            href = dict(attrs).get("href")
            if href:
                self.cell["links"].append(href)

    def handle_data(self, data):
        self.text.append(data)
        if self.cell is not None:
            self.cell["text"] += data

    def handle_endtag(self, tag):
        if tag in ("td", "th") and self.cell is not None:
            self.cell["text"] = " ".join(self.cell["text"].split())
            self.row.append(self.cell)
            self.cell = None
        elif tag == "tr" and self.row is not None:
            self.rows.append(self.row)
            self.row = None


def number(text):
    value = text.replace(",", "").replace("+", "").strip()
    return int(value) if re.fullmatch(r"-?\d+", value) else None


def read_page(url, cache):
    if cache.exists():
        return cache.read_text(encoding="utf-8")
    for attempt in range(3):
        try:
            request = urllib.request.Request(url, headers={"User-Agent": "PacificaStudy/1.0 (public music research)"})
            with urllib.request.urlopen(request, timeout=40) as response:
                html = response.read().decode("utf-8")
            cache.write_text(html, encoding="utf-8")
            time.sleep(0.35)
            return html
        except Exception:
            if attempt == 2:
                raise
            time.sleep(2 ** (attempt + 1))


def ranking(html):
    parser = Tables()
    parser.feed(html)
    artists = []
    for row in parser.rows:
        if len(row) != 6 or number(row[0]["text"]) is None:
            continue
        rank = number(row[0]["text"])
        if rank > 500:
            continue
        link = next((link for link in row[1]["links"] if link.endswith("_songs.html")), None)
        if not link:
            raise ValueError(f"Missing artist link at rank {rank}")
        artist_id = Path(urlparse(link).path).name.removesuffix("_songs.html")
        artists.append({"rank": rank, "artist": row[1]["text"], "monthly_listeners": number(row[2]["text"]),
                        "daily_listener_change": number(row[3]["text"]), "peak_rank_since_2023_03_01": number(row[4]["text"]),
                        "peak_listeners_since_2023_03_01": number(row[5]["text"]), "spotify_id": artist_id,
                        "spotify_url": f"https://open.spotify.com/artist/{artist_id}", "source_url": urljoin(SOURCE, link)})
    assert [artist["rank"] for artist in artists] == list(range(1, 501)), "Expected exactly ranks 1-500"
    assert len({artist["spotify_id"] for artist in artists}) == 500, "Duplicate Spotify artists"
    assert all(a["monthly_listeners"] >= b["monthly_listeners"] for a, b in zip(artists, artists[1:]))
    return artists


def songs(html):
    parser = Tables()
    parser.feed(html)
    tracks = []
    for row in parser.rows:
        if len(row) < 3:
            continue
        link = next((link for link in row[0]["links"] if link.startswith("https://open.spotify.com/track/")), None)
        if link:
            tracks.append({"title": row[0]["text"].removeprefix("* "), "url": link,
                           "streams": number(row[1]["text"]), "daily_streams": number(row[2]["text"]),
                           "feature_credit": row[0]["text"].startswith("* ")})
    assert tracks and all(track["streams"] is not None for track in tracks), "No valid song stats"
    tracks.sort(key=lambda track: track["streams"], reverse=True)
    updated = re.search(r"Last updated:\s*(\d{4}/\d{2}/\d{2})", " ".join(parser.text))
    total = sum(track["streams"] for track in tracks)
    return {"songs": tracks[:3], "song_chart_updated": updated.group(1) if updated else "Not stated",
            "listed_tracks": len(tracks), "listed_track_streams": total,
            "top_three_share_of_listed_streams": sum(track["streams"] for track in tracks[:3]) / total,
            "current_daily_leader": max((track for track in tracks if track["daily_streams"] is not None), key=lambda track: track["daily_streams"], default=None)}


def collect(artist, folder):
    try:
        artist.update(songs(read_page(artist["source_url"], folder / f'{artist["spotify_id"]}.html')))
        artist["research_status"] = "References collected; listening pending"
    except Exception as error:
        artist["research_status"] = "Song references unavailable"
        artist["error"] = str(error)
    return artist


def main():
    args = argparse.ArgumentParser()
    args.add_argument("--output", required=True)
    options = args.parse_args()
    output = Path(options.output).resolve()
    output.mkdir(parents=True, exist_ok=True)
    cache = output / "cache"
    cache.mkdir(exist_ok=True)
    artists = ranking(read_page(SOURCE, cache / "listeners.html"))
    with ThreadPoolExecutor(max_workers=3) as pool:
        futures = [pool.submit(collect, artist, cache) for artist in artists]
        for done, future in enumerate(as_completed(futures), 1):
            future.result()
            if done % 25 == 0:
                print(f"Artist reference pages: {done}/500", flush=True)
    result = {"retrieved_at_utc": datetime.now(timezone.utc).isoformat(), "ranking_source": SOURCE,
              "ranking_source_as_of": "Not stated on chart; retrieval date is not chart publication date",
              "metric": "Monthly listeners; unique listeners over the rolling 28-day window, not artistic quality",
              "coverage": "First 500 entries in Kworb's tracked public chart; not an official exhaustive Spotify census",
              "artists": artists}
    (output / "spotify-500.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    with (output / "spotify-500.csv").open("w", encoding="utf-8-sig", newline="") as file:
        writer = csv.writer(file)
        writer.writerow(["Rank", "Artist", "Monthly listeners", "Spotify", "Reference 1", "Reference 2", "Reference 3", "Chart source", "Status"])
        for artist in artists:
            references = [song["title"] for song in artist.get("songs", [])]
            writer.writerow([artist["rank"], artist["artist"], artist["monthly_listeners"], artist["spotify_url"], *(references + [""] * (3 - len(references))), artist["source_url"], artist["research_status"]])
    errors = [artist["artist"] for artist in artists if "error" in artist]
    print(json.dumps({"artists": len(artists), "song_reference_pages": 500 - len(errors), "errors": errors,
                      "first": artists[0]["artist"], "last": artists[-1]["artist"]}), flush=True)


if __name__ == "__main__":
    main()
