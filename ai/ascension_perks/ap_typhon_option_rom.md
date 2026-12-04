# Typhon Option

- **Type:** Ascension perk
- **ID:** `ap_typhon_option_rom`
- **Listed in:** [Ascension perks](https://www.stnewhorizons.org/ai/ascension_perks/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_typhon_option_rom](https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_typhon_option_rom)

## Properties

- **File:** `00_ascension_perks.txt`
- **Icon:** `ap_typhon_option_rom`

## Description

The time has come to seek closer ties with empires that share similar objectives and ambitions to counter the threat the many alien alliances pose for us. Adds +150 to diplomatic relationship with the following empires: The Tholian Assembly, The Breen Confederacy, The Tzenkethi Coalition, The Gorn Hegenomy and The Kinshayan Holy Order. Ends rivalries between the aforementioned (AI controlled) empires and grants diplomacy intel visibility with them. Also available for the Tholians. Not available when at war against aforementioned empires.

## Requirements

Conditions to pick this perk (possible):

- Requires more than **2** Ascension Perks

## Potential

Conditions for this perk to be shown at all (potential):

- Country flag *"romulan_star_empire"* is set
- Target "kinshayaHolyOrder" exists
- Target "breen confederacy" exists
- Target "tzenkethi coalition" exists
- Target "tholian assembly" exists
- Target "gorn empire" exists
- Has Established Contact: Event Target:Tholian Assembly OR Has Established Contact: Event Target:Breen Confederacy OR Has Established Contact: Event Target:Tzenkethi Coalition
- **None of these:**
  - Is at war with Target "breen confederacy"
  - Is at war with Target "tzenkethi coalition"
  - Is at war with Target "tholian assembly"
  - Is at war with Target "gorn empire"
  - Is at war with Target "kinshayaHolyOrder"
- **None of these:**
  - Country flag *"ap_typhon_option_enabled"* is set
  - Has ascension perk **Typhon Option**

## Required ascension perks

3+ already activated (number of ascension perks the empire must already have).

## Required empire

Only for empires with these country flags:

- `romulan_star_empire`

## On enabled

Happens when this perk is picked:

- ***Behind the scenes:***
  - Trigger event [STH_typhon_option_event.1](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.1.md)

## AI weight

How strongly the AI prefers this perk (not shown on the interactive page):

- `factor = 5`
- **Blocked** if
  - **For any country where:**
    - Country flag *"tholian_assembly"* is set
    - Is player-controlled
- **More likely (x10)** if
  - Is hostile to Target "klingon empire" OR Is hostile to Target "united federation of planets"
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
    - Is In Federation With: Event Target:Klingon Empire

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Events (1)

- [`STH_typhon_option_event.1`](https://www.stnewhorizons.org/ai/events/STH_typhon_option_event.1.md) - in: on enabled

---

[Ascension perks index](https://www.stnewhorizons.org/ai/ascension_perks/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
