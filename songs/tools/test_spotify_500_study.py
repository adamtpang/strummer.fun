import importlib.util
import unittest
from pathlib import Path

spec = importlib.util.spec_from_file_location("study", Path(__file__).with_name("spotify-500-study.py"))
study = importlib.util.module_from_spec(spec)
spec.loader.exec_module(study)


class ParserTests(unittest.TestCase):
    def test_nested_cells_entities_and_negative_numbers(self):
        parser = study.Tables()
        parser.feed('<table><tr><td>1</td><td><div><a href="artist/id_songs.html">Earth, Wind &amp; Fire</a></div></td></tr></table>')
        self.assertEqual(parser.rows[0][1], {"text": "Earth, Wind & Fire", "links": ["artist/id_songs.html"]})
        self.assertEqual(study.number("-182,490"), -182490)
        self.assertIsNone(study.number("Unknown"))

    def test_ranking_requires_500_unique_ordered_artists(self):
        rows = ''.join(f'<tr><td>{rank}</td><td><a href="artist/id{rank}_songs.html">Artist {rank}</a></td><td>{1000-rank}</td><td>+5</td><td>1</td><td>2,000</td></tr>' for rank in range(1, 501))
        artists = study.ranking(f'<table>{rows}</table>')
        self.assertEqual(len(artists), 500)
        self.assertEqual(artists[-1]["rank"], 500)
        with self.assertRaises(AssertionError):
            study.ranking(rows.replace("id500_songs", "id499_songs"))
        with self.assertRaises(AssertionError):
            study.ranking(rows.replace('<td>500</td>', '<td>501</td>', 1))

    def test_songs_sort_numeric_counts_and_preserve_features(self):
        html = 'Last updated: 2026/10/04<table><tr><td>* <a href="https://open.spotify.com/track/a">Small</a></td><td>20</td><td>2</td></tr><tr><td><a href="https://open.spotify.com/track/b">Big</a></td><td>100</td><td>1</td></tr></table>'
        result = study.songs(html)
        self.assertEqual(result["songs"][0]["title"], "Big")
        self.assertTrue(result["songs"][1]["feature_credit"])
        self.assertEqual(result["current_daily_leader"]["title"], "Small")
        self.assertEqual(result["listed_track_streams"], 120)
        self.assertEqual(result["top_three_share_of_listed_streams"], 1)
        self.assertEqual(result["song_chart_updated"], "2026/10/04")

    def test_missing_song_data_fails_instead_of_fabricating(self):
        with self.assertRaises(AssertionError):
            study.songs('<html>No songs</html>')


if __name__ == "__main__":
    unittest.main()
