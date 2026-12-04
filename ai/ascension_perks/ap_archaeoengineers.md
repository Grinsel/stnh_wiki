# Archaeo-Engineers

- **Type:** Ascension perk
- **ID:** `ap_archaeoengineers`
- **Listed in:** [Ascension perks](https://www.stnewhorizons.org/ai/ascension_perks/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_archaeoengineers](https://www.stnewhorizons.org/governments.html?tab=perks&select=ap_archaeoengineers)

## Properties

- **File:** `00_ascension_perks.txt`
- **Icon:** `ap_archaeoengineers`

## Description

Combining proven archaic technology with contemporary engineering will give us a timeless advantage.

## Modifiers

Effects of this perk:

- **Modifier:**
  - +1 Country Scientist Cap Add
  - -10% Starbase Shipyard Build Minor Artifacts Cost

## Requirements

Conditions to pick this perk (possible):

- *Never*

## Potential

Conditions for this perk to be shown at all (potential):

- Requires DLC: **Ancient Relics Story Pack**
- *Never*
- **Not:** Has ascension perk **Archaeo-Engineers**

## AI weight

How strongly the AI prefers this perk (not shown on the interactive page):

- `factor = 4.5`
- **More likely (x2)** if Has **Materialist** ethic
- **More likely (x3)** if Has **Fanatic Materialist** ethic
- **More likely (x5)** if
  - **Count Archaeological Site:**
    - Count: more than 3
    - **Where:**
      - Is owned by The root scope
      - Is Site Completed: **yes**
- **More likely (x2)** if
  - **Resource Stockpile Compare:**
    - Resource: Minor Artifacts
    - Value: more than 1000
- **More likely (x2)** if Is Xenophile
- **Blocked** if Is Xenophobe
- **Less likely (x0.25)** if Is Spiritualist

## Mentioned in this entry (1)

Other wiki entries whose IDs appear in this entry's conditions, effects or weights:

### Resources (1)

- [Minor Artifacts](https://www.stnewhorizons.org/ai/resources/minor_artifacts.md) (`minor_artifacts`) - in: AI weight

---

[Ascension perks index](https://www.stnewhorizons.org/ai/ascension_perks/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
