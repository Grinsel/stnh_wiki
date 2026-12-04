# Hydrocentric

- **Type:** Ascension perk
- **ID:** `ap_hydrocentric`
- **Listed in:** [Ascension perks](https://www.stnewhorizons.org/ai/ascension_perks/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_hydrocentric](https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_hydrocentric)

## Properties

- **File:** `00_ascension_perks.txt`
- **Icon:** `ap_hydrocentric`

## Description

No longer shall we settle for "good enough" replacements for our oceanic abodes: no planet shall be deemed fit for colonization until it has been thoroughly inundated.

## Modifiers

Effects of this perk:

- **Modifier:**
  - -25% Terraforming to Ocean Worlds Cost

## Requirements

Conditions to pick this perk (possible):

- *Never*

## Potential

Conditions for this perk to be shown at all (potential):

- Has Aquatics: **yes**
- **Not:** Has ascension perk **Hydrocentric**
- Has trait **Pelagic Preference**

## On enabled

Happens when this perk is picked:

- *Allows the construction of Ice Mining Stations on starbases, which enable the Expand Planetary Sea decision on Ocean worlds and Flood Habitat decision on Habitats. Species with the Aquatic or Waterproof trait gain 50% greater benefits for living on Ocean worlds, but penalties for living on non-Wet worlds are likewise amplified.*
- **If the following is true:**
  - Requires DLC: **Apocalypse**
- **Then do:**
  - **If the following is true:**
    - Has ascension perk **Colossus Project**
  - **Then do:**
    - *Unlocks the Deluge Colossus Weapon.*
  - **Otherwise:**
    - *Unlocks the Deluge Colossus Weapon (requires Colossus Project Ascension Perk).*
- ***Behind the scenes:***

## AI weight

How strongly the AI prefers this perk (not shown on the interactive page):

- `factor = 80`
- **Less likely (x0.5)** if Is not Xenophobe AND Is not a Hive Mind
- **More likely (x5)** if Has origin **Ocean Paradise**

## Mentioned in this entry (2)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Ascension perks (1)

- [Colossus Project](https://www.stnewhorizons.org/ai/ascension_perks/ap_colossus.md) (`ap_colossus`) - in: on enabled

### Traits (1)

- [Pelagic Preference](https://www.stnewhorizons.org/ai/traits/trait_pc_ocean_preference.md) (`trait_pc_ocean_preference`) - in: potential

---

[Ascension perks index](https://www.stnewhorizons.org/ai/ascension_perks/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
