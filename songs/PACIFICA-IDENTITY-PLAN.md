# Pacifica identity plan

Status: **domain and handle decision required**. No domain, email service,
account, or handle has been purchased or changed.

Current creative direction: keep **Pacifica** as the public band name. The
domain and account handles do not have to repeat the artist name exactly, but
the same handle should be used on every core social platform.

## Why the identity needs a reset

- Adam owns Instagram `@pacificapacifica`.
- TikTok `@pacificapacifica` belongs to someone else.
- The bare name Pacifica is already used by multiple recording artists. The
  most visible current collision is an established Buenos Aires rock duo with
  an active Spotify and Apple Music catalog.
- A standardized suffix therefore needs to identify the artist on streaming
  services as well as identify the accounts on social platforms.

Changing only the social handle while releasing as `Pacifica` would leave the
most important search and catalog collision unsolved.

## Domain direction

The live Vercel registrar check on August 30, 2026 reported `pacifica.art` as
available. It is a premium domain there: **$300.30 for the first year and $77
per year to renew**. Availability is not a reservation, and another registrar
may quote a different price.

Recommended domain and email system if Adam accepts that price:

- Website: **`pacifica.art`**
- Public contact: **`hello@pacifica.art`**
- Private platform sign-ins: **`accounts@pacifica.art`**
- Owner mailbox: **`adam@pacifica.art`**

## Handle systems

`@pacificaart` is rejected as the canonical handle because an unrelated
Instagram account already owns it. `@pacifica1000` is also rejected because an
unrelated X account owns it and a YouTube channel resolves at that handle.

Public availability checks can rule a candidate out, but they cannot reserve a
name or conclusively verify TikTok. The final Instagram, TikTok, and YouTube
check must happen in one authenticated claim session.

| Rank | Handle everywhere | Public check result | Assessment |
| --- | --- | --- | --- |
| 1 | **`@madebypacifica`** | No public collision found on Instagram search, YouTube, X, SoundCloud, or Bandcamp. TikTok remains unverified. | Recommended. It keeps the display name Pacifica and reads naturally on credits, bios, and visual work. |
| 2 | **`@pacificaforever`** | No public collision found on Instagram search, YouTube, X, SoundCloud, or Bandcamp. TikTok remains unverified. | More evocative and band-like, but less literal about authorship. |
| 3 | **`@pacificasongs`** | No public collision found on Instagram search, X, SoundCloud, or Bandcamp. YouTube returned an ambiguous successful route, so it needs manual verification. TikTok remains unverified. | Clear, but weaker as a worldbuilding identity. |

`hellopacifica` and `wearepacifica` are rejected even though their `.com`
domains appeared unregistered. Both identifiers have already been associated
with unrelated music projects.

### Recommendation

Use this complete system without punctuation variants:

- Artist name: **Pacifica**
- Handle: **`@madebypacifica`**, pending the authenticated claim check
- Domain: **`pacifica.art`**
- Public email: **`hello@pacifica.art`**
- Private account email: **`accounts@pacifica.art`**
- Owner mailbox: **`adam@pacifica.art`**

If any one of Instagram, TikTok, or YouTube cannot take `@madebypacifica`, do
not add an underscore on just that platform. Move the entire social system to
`@pacificaforever` while keeping the `pacifica.art` domain and email.

## Accounts that matter

### Claim for launch

| Surface | Purpose | Identifier rule |
| --- | --- | --- |
| Domain | Canonical ownership and website | Exact selected domain |
| Email | Sign-ins, recovery, public contact | One mailbox with private and public aliases |
| Instagram | Visual identity and reels | Exact canonical handle |
| TikTok | Discovery and short video | Exact canonical handle |
| YouTube | Shorts, videos, and official catalog | Exact canonical handle |
| SoundCloud | Fast audio references and works in progress | Exact canonical handle |
| DistroKid | Distribution account | Private account email, exact artist name |
| Spotify for Artists | Catalog ownership after delivery | Exact artist name, no reservable handle |
| Apple Music for Artists | Catalog ownership after delivery | Exact artist name, no reservable handle |

### Reserve after launch

- Bandcamp, using the canonical handle if available
- Threads, attached to the canonical Instagram account
- Facebook Page, X, Bluesky, and Discord only when there is a real publishing
  reason to maintain them

Creating empty accounts everywhere is not the goal. A consistent identity on
the four content surfaces is enough to ship.

## Email and account security

Use one real custom-domain mailbox with aliases rather than a free forwarding
address that cannot reliably send mail.

Recommended provider: **Fastmail**, because one account can use a custom domain
and multiple addresses without buying a broader office suite. Google Workspace
Starter is the fallback when keeping the Gmail interface matters more than
cost or simplicity.

Address roles:

- `adam@...`: private owner mailbox
- `accounts@...`: private alias for platform sign-ins and recovery
- `hello@...`: public contact alias
- `press@...`: add only when needed

Registrar recovery must use Adam's existing non-Pacifica email. Otherwise a DNS
or mail outage could also lock Adam out of the domain account needed to repair
it. Turn on registrar lock, auto-renew, passkeys or TOTP, and store recovery
codes in Adam's password manager.

## Claim order

1. Adam selects one complete naming system.
2. Recheck the domain and the exact Instagram, TikTok, and YouTube handles in
   one session. Stop if a core handle is unavailable.
3. Adam confirms the live domain price and buys the domain. Domain registration
   is billable and non-refundable.
4. Create the email mailbox and aliases, then configure SPF, DKIM, and DMARC.
   DNS changes require Adam's explicit approval before execution.
5. Claim TikTok, YouTube, SoundCloud, and optionally Bandcamp using the private
   account email.
6. Rename the existing Instagram account last, after the other core handles are
   secured. Do not release its current handle early.
7. Standardize the display name, avatar, bio, and domain link across the four
   content surfaces.
8. Create the DistroKid account under the exact selected artist name. Adam owns
   the payment, terms, identity verification, and final release submission.
9. Deliver Girl Bossa, then claim Spotify for Artists and Apple Music for
   Artists from the resulting catalog profiles.

## Definition of done

- One unique artist name used in release metadata
- One exact handle on Instagram, TikTok, YouTube, and SoundCloud
- One owned domain with auto-renew and registrar lock
- One working private mailbox plus `accounts@` and `hello@` aliases
- Passkeys or TOTP and stored recovery codes on every account
- One ownership register recording account URL, login alias, recovery method,
  2FA state, and claim status without storing passwords in this repository
