# Prison Headquarters III

- **Type:** Building
- **ID:** `building_penal_capital_4`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_penal_capital_4](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_penal_capital_4)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 720 days
- **Capital building:** Yes
- **Can be built:** No
- **Can be demolished:** No
- **Building sets:** `government`
- **Icon:** `building_penal_colony`
- **File:** `STH_capital_buildings.txt`

## Description

Capitol Building The supreme command centre of the entire penal colony. Beneath a facade of sterile efficiency, the most advanced systems of control and subjugation are implemented. It is a system so complete and inescapable that its inhabitants, even the guards, are all part of the same, flawlessly managed machine. This building is equivalent to a level 4 Capital Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Colonial Authority](https://www.stnewhorizons.org/ai/tech/tech_society_colonial_357.md) (`tech_society_colonial_357`)

## Upgraded from

- [Prison Headquarters II](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_3.md) (`building_penal_capital_3`)

## Upgrade chain (3 levels)

1. [Prison Headquarters I](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_2.md) (`building_penal_capital_2`)
2. [Prison Headquarters II](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_3.md) (`building_penal_capital_3`)
3. [Prison Headquarters III](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_4.md) (`building_penal_capital_4`) (this building)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +100 Minerals
- **Upkeep:**
  - +5 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Warden](https://www.stnewhorizons.org/ai/jobs/warden.md) (`warden`): +300 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -5

## Modifiers

- **Planet Modifier:**
  - +2400 Housing
  - +6000 Amenities
  - +300 Warden Jobs
  - +4 Branch Office Target Max Buildings Add
- **Country Modifier:**
  - +2 Leader Capacity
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
  - Does not have a drone authority
- Has active modifier **Penal Colony**

## Allow

Conditions that must be met to build it (`allow`):

- Sapient Pops $OPERATION$ $NUM|Y$: at least 5000

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
