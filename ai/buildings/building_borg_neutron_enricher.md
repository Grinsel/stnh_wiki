# Hydrolytic Neutron Enricher

- **Type:** Building
- **ID:** `building_borg_neutron_enricher`
- **Listed in:** [Buildings > Manufacturing](https://www.stnewhorizons.org/ai/buildings/groups/manufacturing.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_borg_neutron_enricher](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_borg_neutron_enricher)

## Properties

- **Category:** Manufacturing (`manufacturing`)
- **Build Time:** 240 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `factory`, `industrial`
- **Icon:** `building_borg_neutron_enricher`
- **File:** `STH_buildings.txt`

## Description

Manufacturing Building Using advanced techniques assimilated from several species, Borg facilities can directly and efficiently convert water-ice into usable Deuterium without a noticeable increase in energy requirements. This building is equivalent to a level 1 Manufacturing Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Mass Scale Matter Enrichment](https://www.stnewhorizons.org/ai/tech/tech_physics_20201.md) (`tech_physics_20201`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +250 Minerals
  - +50 Water-Ice
- **Upkeep:**
  - +12 Energy Credits
  - +12 Water-Ice
- **Produces:**
  - **Trigger:**
    - **The owner:**
      - **Not:** Has Deficit: Water-Ice
  - +3 Deuterium

## Jobs provided (1)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Tertiary Adjunct](https://www.stnewhorizons.org/ai/jobs/maintenance_drone_borg.md) (`maintenance_drone_borg`): +100 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Deuterium](https://www.stnewhorizons.org/ai/resources/sr_deuterium.md) (`sr_deuterium`) +3
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -12, [Water-Ice](https://www.stnewhorizons.org/ai/resources/sr_water.md) (`sr_water`) -12

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Is Assimilator Tech: **yes**
  - **Modifier:**
    - +100 Maintenance Drone Borg Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- Non Standard Non Industrial Capitals: **no**
- **The owner:**
  - Is Assimilator Tech: **yes**

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
