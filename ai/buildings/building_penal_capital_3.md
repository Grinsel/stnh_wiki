# Prison Headquarters II

- **Type:** Building
- **ID:** `building_penal_capital_3`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_penal_capital_3](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_penal_capital_3)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 480 days
- **Capital building:** Yes
- **Can be built:** No
- **Can be demolished:** No
- **Building sets:** `government`
- **Icon:** `building_penal_colony`
- **File:** `STH_capital_buildings.txt`

## Description

Capitol Building A fortified and self-contained complex dedicated to the security and management of the colony. The addition of dedicated power conduits and advanced surveillance technology consolidates control and makes the facility increasingly self-sufficient, a fortress within a prison. This building is equivalent to a level 3 Capital Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Streamlined Planetary Bureaucracy](https://www.stnewhorizons.org/ai/tech/tech_society_21201.md) (`tech_society_21201`)

## Upgrades To

- [Prison Headquarters III](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_4.md) (`building_penal_capital_4`)

## Upgraded from

- [Prison Headquarters I](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_2.md) (`building_penal_capital_2`)

## Upgrade chain (3 levels)

1. [Prison Headquarters I](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_2.md) (`building_penal_capital_2`)
2. [Prison Headquarters II](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_3.md) (`building_penal_capital_3`) (this building)
3. [Prison Headquarters III](https://www.stnewhorizons.org/ai/buildings/building_penal_capital_4.md) (`building_penal_capital_4`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals
- **Upkeep:**
  - +3 Energy Credits

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Warden](https://www.stnewhorizons.org/ai/jobs/warden.md) (`warden`): +200 (planet modifier)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -3

## Modifiers

- **Planet Modifier:**
  - +1800 Housing
  - +4500 Amenities
  - +200 Warden Jobs
  - +3 Branch Office Target Max Buildings Add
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

- Sapient Pops $OPERATION$ $NUM|Y$: at least 3000

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
