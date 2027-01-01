# Party Atlas

An interactive map of the political parties in the 20 largest economies (IMF WEO April 2026, nominal GDP).

Visit [Party Atlas](https://nbustos.github.io/party-atlas/).

## Run

Open `index.html` in a browser; no build step. Or serve it: `python3 -m http.server`.

Test data integrity: `node --test`.

## Use

- Click a flag, the ‹ › arrows, or press ← → to switch country.
- Search by country or party name.
- Hover the seat chart to isolate a party; click it to jump to its card.
- Filter by government or opposition. URLs such as `#de` link to a country.
- Expand **History & websites** on a party card for background and organisation links. Combined groups may link to individual members; missing links are identified.

## Data

Snapshot: **31 December 2026**, lower (or only) chamber. Seat and party data is in `data.js`; background and website links are in `party-details.js`.

Compiled from secondary open-source compilations on GitHub, themselves drawing on Wikipedia, Wikidata and official parliamentary data:

- [alvnwk/archepedia](https://github.com/alvnwk/archepedia): current parliamentary groups and events (December 2026)
- [KenLinz/politiview](https://github.com/KenLinz/politiview): election results, leaders, colours
- [iwaszm/theworld](https://github.com/iwaszm/theworld): IMF GDP figures

### Caveats

- Primary sources (parliament and electoral commission sites) were **not** directly checked. Verify before citing.
- Seat totals are checked by tests; party leaders, ideologies and notes are curated and may be incomplete or out of date.
- Historical summaries and organisation links are curated and may be incomplete or change. Websites have not been independently checked for availability or ownership.
- Left–right placement and government/opposition labels are editorial judgements.
- Dots in the seat chart are ordered by that placement. They do not show actual seating.

Flags: [flag-icons](https://github.com/lipis/flag-icons) (MIT, see `flags/LICENSE`).
