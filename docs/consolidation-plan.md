# AeroTrader consolidation plan

**Proposal for team review · 18 December 2026**  
**First milestone** — Play all six stories in one build with Joe’s optional KUB Chain wallet. Keep both existing sites available until the team approves a replacement.

[GitHub Pages playtest](https://sowoneulmalhaebwa.github.io/aerotrader/) · [Joe’s Cloudflare demo](https://orange-bonus-7181.joeongarjphanchai.workers.dev/) · [Story and card guide](story-and-card-guide.md) · [Release checklist](#release-checklist)

## What each version contributes

| Starting point | Keep | Integration work |
| --- | --- | --- |
| GitHub Pages | Story selection, two perspectives per story, sequel choices, boss unlock, album and duplicate exchanges | Use this game as the base. Make wallet features optional in the album and story scenes. |
| Joe’s demo | *Paper Wings*, wallet connection, on-chain recording of cards, purchases and ownership recovery | Bring Joe’s source into the shared project. Preserve the identity of every existing purchase. |

**First decision for the team.** Keep the entire story path playable without a wallet. Start with wallet support for the existing 12 *Paper Wings* cards. Consider extending it to the other 60 designs only after Joe confirms how the contract handles additional IDs.

## How Kit’s card should work

In Bangkok, Kit offers Mali a plane spotter card with a sketch of the airport train route. The two builds currently handle that offer differently. This scene is the first test of whether the combined game works.

| Player choice | Inventory change | Story result |
| --- | --- | --- |
| Trade a duplicate | Exchange one spare role card for Kit’s card. Keep the first copy. | Use the map clue and carry Kit’s map into Story 2. |
| Buy Kit’s card | Keep the spare. Grant the wallet-backed card only after confirmation. | Use the map clue and carry Kit’s map into Story 2. |
| Use an owned card | Reuse the card without another charge or duplicate reward. | Use the map clue and carry Kit’s map into Story 2. |
| Keep the spare for Dao | Spend nothing and keep the spare. | Use the flight-number clue and carry Dao’s keepsake into Story 2. |

Record the player’s choice for **this run** separately from permanent card ownership. A returning owner can still choose Dao’s ending. If a payment is cancelled or fails, return to the offer with the inventory unchanged. If confirmation is pending, let the player check its status before retrying.

## Stories and collection

| Story | Unlock requirement | What to verify |
| --- | --- | --- |
| 01 · Paper Wings | Available immediately | Mali and Nok lead to different flight numbers. Kit’s offer works with and without a wallet. |
| 02 · Welcome to the Lion City | Complete 01 | The arrival remembers the flight and keepsake from the latest completed run. |
| 03 · Heading North | Available immediately | The domestic journey works independently of the international stories. |
| 04 · An Expat with Christmas Gifts I | Available immediately | Save the gift choice at the ending. |
| 05 · An Expat with Christmas Gifts II | Complete 04 | The customs scene reflects the gift selected in 04. |
| Boss · A Lounge of Ice and Fire | Collect 20 distinct normal cards | Both perspectives together award all three ultra-rares. |

An unfinished prequel cannot unlock its sequel or overwrite an earlier completed result. Count each normal design once toward the boss. Duplicates, album previews and additional ownership records for the same design add nothing.

| Collection | Designs | Proposed acquisition |
| --- | ---: | --- |
| Normal | 54 | Earn all nine per story through play and NPC trades. Offer optional on-chain recording where supported. |
| Rare | 15 | Three per normal story. Preserve existing purchases and discuss special events for later releases. |
| Ultra-rare | 3 | Earn through the boss endings. Consider optional on-chain recording later. |
| **Total** | **72** | **All six storylines remain completable without spending KUB.** |

## Wallet and save compatibility

- **Preserve existing IDs.** The [demo’s ownership lookup](https://orange-bonus-7181.joeongarjphanchai.workers.dev/game/payments.js) checks IDs 0–11, covering nine normal and three rare cards. Keep that mapping for *Paper Wings*, including Kit at ID 8. Identify every game card by story, rarity and slot. Map it to a network, contract and on-chain ID only where supported.
- **Separate story progress from purchases.** Store completed runs, choices, ordinary cards and settings locally. Verify ownership for the connected account and network. Recheck on account or network changes. Disconnecting should leave local progress intact.
- **Plan for both existing saves.** The sites use separate browser storage. Support the original `pw-album1` collection and the six-story `aerotrader.stories.1` save. Propose a versioned export and import with a preview and backup. Preserve quantities without adding the same export twice. Let the player choose which completed run to keep when outcomes conflict. An album alone cannot prove a story was finished or a purchase was made.
- **Keep routine tests free of real payments.** The [demo configuration](https://orange-bonus-7181.joeongarjphanchai.workers.dev/game/wallet-config.js) selected Mainnet at review time. Start with simulated responses. Use a separate testnet configuration once Joe confirms a suitable test contract. Check wallet callbacks on the intended host and show the network and price before any purchase.

## Suggested responsibilities

| Team member | First deliverable |
| --- | --- |
| Ant · Story and design | Finalise Kit’s four choices, ending dialogue, sequel continuity and card acquisition rules. |
| Porsche · Gameplay | Plan the story and album interface, save migration and tests for unlocks and duplicate rewards. |
| Joe · Wallet and hosting | Confirm the deployed source revision, supported wallets, contract ID limits, recovery behaviour and deployment rollback steps. |
| Everyone | Play both roles, compare results and agree when the integrated build is ready. |

## Proposed delivery schedule

These are flexible targets for discussion. The two live deployments stay independent during integration.

| Dates | Milestone | Evidence of completion |
| --- | --- | --- |
| 18–24 Dec 2026 | Agree on scope | Confirm the card rules, responsibilities and testing environment. |
| 25–31 Dec | Preserve both builds | Identify restorable versions of both sites and bring Joe’s source into a review branch. |
| 1–7 Jan 2027 | v0.2.0 · Wallet connection | All six stories work with the wallet connected or disconnected. |
| 8–14 Jan | v0.2.1 · Paper Wings | Verify previous purchases and all four choices at Kit’s offer. |
| 15–21 Jan | v0.2.2 · Save compatibility | Test old albums, conflicting saves, both sequel paths and the boss threshold. |
| 22–28 Jan | Integrated beta | Complete the checklist below and agree on release or further fixes. |

**Proposed publishing workflow.** GitHub Pages currently follows `main`. For integration, keep experimental work on `feature/stories`, `feature/gameplay` and `feature/wallet`, then combine it on `develop` for review. After team approval, consider publishing playtests from `develop` and stable releases from `main` through Cloudflare. Keep a known-good version of Joe’s demo available for rollback.

**Later releases.** Consider wider on-chain card support in v0.3.0 after confirming contract compatibility. Revisit airport minigames in v0.4.0.

## Release checklist

Use the [existing playthrough tests](../tests/playthrough.cjs) and [team playtests](story-and-card-guide.md#team-playtests) as the starting point.

### Gameplay

- [ ] Complete all six stories from both perspectives without a wallet. Collect all 54 normals and three ultra-rares.
- [ ] Leave 01 and 04 early. Check that 02 and 05 stay locked until their respective prequels are finished.
- [ ] Verify AT 216 with Dao’s spare and AT 261 with Kit’s map in 02. Test the sketchbook and tie branches in 05.
- [ ] At 19 distinct normals, earn a duplicate and confirm the boss stays locked. Earn the 20th design and confirm it opens.

### Wallet and recovery

- [ ] Restore existing *Paper Wings* purchases and confirm that the same slot in a different story stays separate.
- [ ] Try all four Kit choices. Check the album, the ending and the next episode after each.
- [ ] Exercise declined, failed and delayed payments. Confirm no double charges or duplicate rewards on retry.
- [ ] Switch accounts, change networks and disconnect. Verify that wallet records follow the account while story progress survives.
- [ ] Import each legacy save twice. Check that counts remain stable and imported data cannot grant verified purchases.

### Deployment

- [ ] Check desktop and mobile controls, asset paths, refresh behaviour and wallet redirects.
- [ ] Confirm that routine playtests cannot initiate Mainnet payments.
- [ ] Test the rollback procedure before replacing either public build.

## First team meeting · 45 minutes

Spend 5 minutes agreeing on the goal, 10 comparing the two builds, 10 reviewing wallet and contract support, 10 deciding Kit’s choices and progression rules, and 10 assigning owners and setting the first review date.

**Decisions to record** — Which wallet features belong in the first beta? How should conflicting saves be resolved? Who approves the switch to the integrated public build?
