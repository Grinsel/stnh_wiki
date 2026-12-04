# Dilithium Distribution Facility

- **Type:** Building
- **ID:** `holding_dilithium_mining_facility`
- **Listed in:** [Buildings > Resource](https://www.stnewhorizons.org/ai/buildings/groups/resource.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_dilithium_mining_facility](https://www.stnewhorizons.org/economy.html?tab=buildings&select=holding_dilithium_mining_facility)

## Properties

- **Category:** Resource (`resource`)
- **Build Time:** 600 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Icon:** `building_ketracel_white_refinery_1`
- **File:** `STH_overlord_holdings.txt`

## Description

Overlord Building Dilithium that is harvested on this world is distributed onwards towards the empires overlord. This building is equivalent to a level 1 Overlord Building.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [Refining Techniques](https://www.stnewhorizons.org/ai/tech/tech_refining_techniques.md) (`tech_refining_techniques`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +200 Minerals
- **Upkeep:**
  - +1 Energy Credits
- **Produces:**
  - +15 Dilithium

## Resource links

How this building appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Dilithium](https://www.stnewhorizons.org/ai/resources/sr_dilithium.md) (`sr_dilithium`) +15
- **Upkeep:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) -1

## Modifiers

- **Planet Modifier:**
  - -0.5 Monthly Loyalty
- **Triggered Planet Modifier:**
  - **Potential:**
    - *Always*
  - +1000 Amenities
  - Mult: Value:Scripted Modifier Mult
  - `MODIFIER = true`
  - `pop_job_amenities_mult = true`

## Potential

Conditions for the building to appear in the build list (`potential`):

- Has deposit **Dilithium Caverns**
- **The owner -> The overlord:**
  - Is a normal country

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
