# AeroTrader • Six airport stories

Open **index.html** locally, or put this folder on a static host. The separate **AeroTrader.html** distribution is a portable copy with the art and scripts embedded. Build it again with `python3 tools/bundle.py`. Use the same browser and address for a continuing game. Some browsers isolate or block storage for local files.

Based on Ant’s *story + card planner I*, the original AeroTrader idea, the Paper Wings story guide and the team’s [8eb6bd4 interface](https://github.com/sowoneulmalhaebwa/aerotrader/commit/8eb6bd4). This prototype does not connect to a wallet, make purchases, track real flights or ask for personal documents. Airport signs, services, people and flight details in the game are fictionalized.

## Playtest with the team

Choose a story, select a character and press Start. Number keys choose stories or answers. Enter advances a single Next button, and C opens the album. Each story has a passenger and staff perspective. Click All stories to leave the current run. Earned cards remain, but you need to reach the ending to finish a story. The first Paper Wings version only stored cards, so earlier players who see a locked sequel need to finish the prequel once in this version.

| Story | Unlock | What to test |
|---|---|---|
| 01 · Paper Wings | Open | Mali or Nok determines the flight. Keep a card for Dao or trade it to Kit. |
| 02 · Welcome to the Lion City | Finish 01 | The most recent completed flight number and keepsake follow Mali to Changi. Play as Mali or Jun. |
| 03 · Heading North | Open | Jing brings a fabric sample to a business pitch. Jord assists from Bangkok. Match the right case at Chiang Mai baggage claim. |
| 04 · An Expat with Christmas Gifts I | Open | Lukas or Ploy picks Dad’s present. Finish at the Zurich flight’s boarding gate. |
| 05 · An Expat with Christmas Gifts II | Finish 04 | The last completed gift choice changes the receipt puzzle and correct customs answer. Nina offers the arrivals-staff perspective. |
| Boss · A Lounge of Ice and Fire | Collect 20 distinct normals | Play Hyeri and Jinyoung separately. Check the call from Bangkok, family reveal and both exclusive rewards. Gentler wording gives identical rewards. |

**Fastest tour.** Play 01, 02 and 03 in that order. Even without trading, a new player has at least 21 different normals after three full stories. Play 04 twice and follow each run with 05 to see both gift outcomes. A sequel remains open if the prequel is replayed.

**Collection.** Six scene cards, one card per playable character and one trading partner per story make nine normal designs. At the second scene, the current role earns two copies so a trade never takes the last copy. Trade before scene five for a hint and one ending, or keep the spare for the other ending. Completing both roles and trading at least once per story fills the normal album. Duplicates do not advance the boss counter. The five regular stories also have three KUB Wallet rare previews each. Only the boss awards ultra-rares.

**Boss spoilers.** Both characters earn *Escaping Seojun’s Wrath*. Hyeri also earns *Successfully Exchanged*. Jinyoung also earns *A Mindset of the Morning Calm*. No reward is withheld for a support choice. The fictional lounge, stalking, abuse of authority and family history are dramatic inventions. The gentler text shortens the account of coercion.

## Editable source

- Dialogue, options and card text live in **game/stories/**. The original story stays in **game/story.js**, with its continuing-story details in **routes.js**. The two Christmas episodes share **christmas.js**.
- **game/play.js** controls the story board, prerequisites, inventory, choices and endings. The browser stores results under `aerotrader.stories.1` and mirrors the original `pw-album1` inventory. No server or account is required. Completion and inventory are local prototype state.
- **game/art.js** and **game/series-art.js** render character and airport graphics. The shared controls and styles remain in **game/**. Rebuild the single HTML file after editing the source so both versions stay in sync.
- **For the event**, add the chosen wallet and Mainnet feature separately. Preview cards have no on-chain ownership. Check the [official brief](https://builder-hub-three.vercel.app/#brief) and [submission form](https://builder-hub-three.vercel.app/#submit) before claiming a working integration.

## Airport references

Checked 15 December 2026. This game simplifies selected journeys. For actual travel check current airline and government instructions.

- **Bangkok departures and the first flight.** [AOT procedures](https://suvarnabhumi.airportthai.co.th/service/airport-guide/detail/Departure_Procedure_MTB), [SAT-1 guide](https://suvarnabhumi.airportthai.co.th/service) and [THAI bag drop](https://www.thaiairways.com/en-de/content/baggage/bagdrop/) inform the distinction between checking in, handing over a bag, screening, outbound passport control for international passengers and boarding.
- **Singapore.** [ICA visitor advice](https://www.ica.gov.sg/about-ica/news-and-publications/public-advisories/visiting-singapore) and [Changi arrival immigration](https://www.changiairport.com/en/fly/arrival-guide/immigration.html) distinguish an SG Arrival Card from entry clearance. Mali has submitted hers before arrival. [Changi’s illustrated arrival sequence](https://www.changiairport.com/content/dam/changiairport/sg/airport/evergreen/changi-terminals/special-assistance/changi-airport-social-story-terminals123-updated-oct2025.pdf#page=49) informs the route through immigration, baggage and customs.
- **Chiang Mai.** [AOT arrival guide](https://chiangmai.airportthai.co.th/service/airport-guide/detail/ArrivalProcedure_CNX) informs the domestic baggage area and belts 1–3. [THAI bag tracking](https://thaiair.thaiairways.com/BAGTRACK/index.jsp) and [delayed baggage guidance](https://www.thaiairways.com/en-kr/content/baggage/delayed-baggage/) inspired the numbered receipt and the preview card. The flight assignments and tag endings are invented.
- **Zurich.** [Zurich Airport border control](https://www.flughafen-zuerich.ch/en/passengers/fly/all-about-the-flight/border-control), [Swiss customs on returning to Switzerland](https://www.bazg.admin.ch/en/return-switzerland-travel-customs) and [the Swiss VAT threshold](https://www.bazg.admin.ch/en/value-added-tax-vat-chf-150-tax-free-limit) inform the gift puzzle. Lukas travels alone with only the two new ordinary gifts for the day. After conversion and applicable foreign VAT deductions, CHF 95 + 40 is inside CHF 150. CHF 95 + 65 is above it, making the whole CHF 160 taxable. The game asks for the taxable value, never the amount of tax owed.
- **Incheon and Bangkok.** [Incheon departure guide](https://airport.kr/ap_en/1413/subview.do) and [Suvarnabhumi arrival procedure](https://suvarnabhumi.airportthai.co.th/service/airport-guide/detail/Arrival_MTB) inform Hyeri’s T2 departure and her arrival. The other characters are fictional and the story is unrelated to any real lounge operator.

## Repeat the browser checks

With Node.js, Playwright and its Chromium browser available, run `node tests/playthrough.cjs` from this folder. Optionally set `CHROMIUM_PATH` to a compatible local browser executable. The test uses a fresh temporary profile. It checks each role, optional trades, retries, sequel gates, role-specific rewards, the 19-to-20 transition, and reloading. Run the bundler before testing edits to the single-file copy.
