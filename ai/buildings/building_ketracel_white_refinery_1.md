# Ketracel-White Refinery

- **Type:** Building
- **ID:** `building_ketracel_white_refinery_1`
- **Listed in:** [Buildings > Resource](https://www.stnewhorizons.org/ai/buildings/groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_ketracel_white_refinery_1](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_ketracel_white_refinery_1)

## Properties

- **Category:** Resource (`resource`)
- **Build Time:** 120 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `mining`, `government`, `urban`, `fortress`, `foundry`
- **Icon:** `building_ketracel_white_refinery_1`
- **File:** `STH_buildings.txt`

## Description

Resource Building To continue to ensure loyalty of soldiers, we genetically engineer them to be dependant on Ketracel-White and then provide them with the only source of the substance. Victory is life! And life, in this case, is Ketracel-White. This building is equivalent to a level 2 Resource Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Ketracel White Distillation](https://www.stnewhorizons.org/ai/tech/tech_ketracel_white.md) (`tech_ketracel_white`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits
- **Produces:**
  - **Trigger:**
    - **The owner:**
      - Country flag *"sona_command"* is set
  - +10 Energy Credits

## Jobs provided (2)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Ketracel White Refiner](https://www.stnewhorizons.org/ai/jobs/chemist.md) (`chemist`): +200 (planet modifier)
- [Trader](https://www.stnewhorizons.org/ai/jobs/commerce.md) (`commerce`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +10
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - +200 Chemist Jobs
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Country flag *"sona_command"* is set
  - **Modifier:**
    - +200 Commerce Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Country flag *"the_dominion"* is set OR Country flag *"sona_command"* is set
- **Any one of:**
  - Has deposit **Sodium Sediment**
  - Planet class is **The Great Link**
  - **The planet:**
    - Has Carrier Flag: Founders Planet

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
