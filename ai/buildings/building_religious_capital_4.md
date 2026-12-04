# Holy Temple

- **Type:** Building
- **ID:** `building_religious_capital_4`
- **Listed in:** [Buildings > Government](groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_religious_capital_4](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_religious_capital_4)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 600 days
- **Capital building:** Yes
- **Can be built:** No
- **Can be demolished:** No
- **Building sets:** `government`
- **Icon:** `building_religious_capital_2`
- **File:** `STH_capital_buildings.txt`

## Description

Capitol Building The holy temples are those that religions consider to be of special religious significance, and are often visited by pilgrims or important religious figures. This building is equivalent to a level 4 Capital Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Colonial Authority](../tech/tech_society_colonial_357.md) (`tech_society_colonial_357`)

## Upgraded from

- [Holy Shrine](building_religious_capital_3.md) (`building_religious_capital_3`)

## Upgrade chain (3 levels)

1. [Holy Site](building_religious_capital_2.md) (`building_religious_capital_2`)
2. [Holy Shrine](building_religious_capital_3.md) (`building_religious_capital_3`)
3. [Holy Temple](building_religious_capital_4.md) (`building_religious_capital_4`) (this building)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +1000 Minerals
- **Upkeep:**
  - +5 Energy Credits

## Jobs provided (2)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Abbot](../jobs/abbot.md) (`abbot`): +400 (planet modifier)
- [Monk](../jobs/preacher.md) (`preacher`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -5

## Modifiers

- **Planet Modifier:**
  - +600 Housing
  - +6000 Amenities
  - +400 Abbot Jobs
  - +6 District Research Max Add
  - +4 Branch Office Target Max Buildings Add
  - +200 Monk Jobs
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Country flag *"sth_has_tech_society_16000"* is set
  - **Modifier:**
    - +1 Max Districts

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Can Have Religious Retreat Planet: **yes**
- Has active modifier **Religious Colony**

## Allow

Conditions that must be met to build it (`allow`):

- Sapient Pops $OPERATION$ $NUM|Y$: at least 1500

---

[Buildings index](index.md) | [All areas](../index.md)
