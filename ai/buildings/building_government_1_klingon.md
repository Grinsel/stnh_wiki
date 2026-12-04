# High Council Chambers

- **Type:** Building
- **ID:** `building_government_1_klingon`
- **Listed in:** [Buildings > Government](https://www.stnewhorizons.org/ai/buildings/groups/government.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_government_1_klingon](https://www.stnewhorizons.org/economy.html?tab=buildings&select=building_government_1_klingon)

## Properties

- **Category:** Government (`government`)
- **Build Time:** 360 days
- **Capital building:** No
- **Can be built:** Yes
- **Can be demolished:** Yes
- **Building sets:** `government`, `fortress`, `embassy`
- **Icon:** `building_central_temple_kdf`
- **File:** `STH_buildings.txt`

## Description

Government Facility The Klingon High Council meets within these chambers, with the house leaders in charge seeking out a powerbase for their house amongst the empire. This building is equivalent to a level 1 Government Facility.

## Prerequisites (1)

All of these technologies must be researched before the building becomes available:

- [High Council](https://www.stnewhorizons.org/ai/tech/tech_society_12296.md) (`tech_society_12296`)

## Resources

Cost to build, upkeep and production:

- Category: Buildings
- **Cost:**
  - +500 Minerals

## Jobs provided (2)

Job slots this building adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Councilor](https://www.stnewhorizons.org/ai/jobs/noble_klingon.md) (`noble_klingon`): +100 (planet modifier)
- [Councilor](https://www.stnewhorizons.org/ai/jobs/noble_klingon.md) (`noble_klingon`): +100 (triggered planet modifier, only while its condition is met)

## Modifiers

- **Planet Modifier:**
  - +100 Noble Klingon Jobs
- **Country Modifier:**
  - +1 Envoys
  - +2% Country Admin Cap Mult
- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - **Count Pop Faction:**
        - **Where:**
          - Is Great House Faction: **yes**
        - Count: at least 1
  - **Modifier:**
    - +100 Noble Klingon Jobs

## Potential

Conditions for the building to appear in the build list (`potential`):

- The owner exists
- **The owner:**
  - Country flag *"klingon_empire"* is set
- **Any one of:**
  - Is the capital world
  - Has deposit **First City**
  - **The planet:**
    - Has Carrier Flag: Planet Qunos

---

[Buildings index](https://www.stnewhorizons.org/ai/buildings/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
