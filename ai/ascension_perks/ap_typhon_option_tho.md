# Typhon Option

- **Type:** Ascension perk
- **ID:** `ap_typhon_option_tho`
- **Listed in:** [Ascension perks](https://www.stnewhorizons.org/ai/ascension_perks/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_typhon_option_tho](https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_typhon_option_tho)

## Properties

- **File:** `00_ascension_perks.txt`
- **Icon:** `ap_typhon_option_tho`

## Description

The time has come to seek closer ties with empires that share similar objectives and ambitions to counter the threat the many alien alliances pose for us. Adds +150 to diplomatic relationship with the following empires: The Tholian Assembly, The Breen Confederacy, The Tzenkethi Coalition, The Gorn Hegenomy and The Kinshayan Holy Order. Ends rivalries between the aforementioned (AI controlled) empires and grants diplomacy intel visibility with them. Also available for the Tholians. Not available when at war against aforementioned empires.

## Requirements

Conditions to pick this perk (possible):

- Requires more than **3** Ascension Perks

## Potential

Conditions for this perk to be shown at all (potential):

- Country flag *"tholian_assembly"* is set
- Has Established Contact: Event Target:Romulan Star Empire OR Has Established Contact: Event Target:Tzenkethi Coalition OR Has Established Contact: Event Target:Gorn Empire
- **None of these:**
  - Is at war with Target "breen confederacy"
  - Is at war with Target "tzenkethi coalition"
  - Is at war with Target "romulan star empire"
  - Is at war with Target "gorn empire"
  - Is at war with Target "kinshayaHolyOrder"
- **None of these:**
  - Country flag *"ap_typhon_option_enabled"* is set
  - Has ascension perk **Typhon Option**

## Required ascension perks

4+ already activated (number of ascension perks the empire must already have).

## Required empire

Only for empires with these country flags:

- `tholian_assembly`

## On enabled

Happens when this perk is picked:

- ***Behind the scenes:***
  - Trigger event [STH_typhon_option_event.3](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.3.md)

## AI weight

How strongly the AI prefers this perk (not shown on the interactive page):

- `factor = 4`
- **Blocked** if
  - **For any country where:**
    - Country flag *"romulan_star_empire"* is set
    - Is player-controlled
- **More likely (x8)** if
  - Is hostile to Target "klingon empire" OR Is hostile to Target "united federation of planets"
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is In Federation With: Event Target:Klingon Empire
- **More likely (x5)** if
  - Is hostile to Target "cardassian union" OR Is hostile to Target "united federation of planets"
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is In Federation With: Event Target:Cardassian Union

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Events (1)

- [`STH_typhon_option_event.3`](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.3.md) - in: on enabled

---

[Ascension perks index](https://www.stnewhorizons.org/ai/ascension_perks/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
