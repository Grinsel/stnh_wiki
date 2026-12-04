# Fabrication Complex I

- **Type:** Building
- **ID:** `building_machine_fabrication_1`
- **Listed in:** [Buildings > Manufacturing](groups/manufacturing.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_machine_fabrication_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_machine_fabrication_1)

## Properties

- **Category:** Manufacturing (`manufacturing`)
- **Build Time:** 120 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `industrial`, `factory`, `foundry`, `mining`
- **Icon:** `building_borg_fabrication_complex_2`
- **File:** `STH_buildings.txt`

## Description

Manufacturing Building A massive fabrication complex allowing the creation of goods with ever increasing complexity. Fabricators allow the player to create a range of possible goods. The fabricated good on this planet can be controlled and adjusted via the Decisions menu. This building is equivalent to a level 1 Manufacturing Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Mass-scale Exotic Matter Synthesisation](../tech/tech_society_12703.md) (`tech_society_12703`)

## Upgrades To

- [Fabrication Complex II](building_machine_fabrication_2.md) (`building_machine_fabrication_2`)

## Upgrade chain (3 levels)

1. [Fabrication Complex I](building_machine_fabrication_1.md) (`building_machine_fabrication_1`) (this building)
2. [Fabrication Complex II](building_machine_fabrication_2.md) (`building_machine_fabrication_2`)
3. [Fabrication Complex III](building_machine_fabrication_3.md) (`building_machine_fabrication_3`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +400 Minerals
- **Upkeep:**
  - +14 Energy Credits
  - +14 Minerals

## Jobs provided (2)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Matter Synthesiser](../jobs/commerce_machine.md) (`commerce_machine`): +100 (planet modifier)
- [Custodian Drone](../jobs/maintenance_drone_robot.md) (`maintenance_drone_robot`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Upkeep:** [Energy Credits](../resources/energy.md) (`energy`) -14, [Minerals](../resources/minerals.md) (`minerals`) -14

## Modifiers

- **Planet Modifier:**
  - +100 Commerce Machine Jobs
  - +15% Job Efficiency for Metallurgist jobs
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Is Robot Country: **yes**
  - **Modifier:**
    - +100 Maintenance Drone Robot Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Has a drone authority
- Non Standard Non Industrial Capitals: **no**

## Allow

Conditions that must be met to build it (`allow`):

- This building requires having at least a level 2 capital facility to support it.: **yes**

---

[Buildings index](index.md) | [All areas](../index.md)
