# Commercial District

- **Type:** District
- **ID:** `district_generator`
- **Listed in:** [Districts](https://www.stnewhorizons.org/ai/districts/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/economy.html?tab=districts&select=district_generator](https://www.stnewhorizons.org/economy.html?tab=districts&select=district_generator)

## Properties

- **Build Time:** 480 days
- **Capped by Modifier:** No
- **Minimum for deposits on planet:** 3
- **File:** `sth_04_energy_districts.txt`

## Description

Entertainment, commodities, services and everything else one could possibly buy with Latinum is found here.

## Prerequisites

No technology required.

## Resources

Cost to build, upkeep and production:

- Category: Commercial District
- **Cost:**
  - +100 Minerals
- **Upkeep:**
  - +1 Minerals
- **Produces:**
  - **Trigger:**
    - The owner exists
    - **The owner:**
      - Has researched **Calabi-Yau Manifold Manipulations**
  - +5 Energy Credits

## Jobs provided (1)

Job slots this district adds through its modifiers (the same values appear as "... Jobs" lines under Modifiers):

- [Technician Drone](https://www.stnewhorizons.org/ai/jobs/technician_drone.md) (`technician_drone`): +200 (triggered planet modifier, only while its condition is met)

## Resource links

How this district appears in the wiki's resource index (each resource page lists it as producer, consumer or modifier):

- **Produces:** [Energy Credits](https://www.stnewhorizons.org/ai/resources/energy.md) (`energy`) +5
- **Upkeep:** [Minerals](https://www.stnewhorizons.org/ai/resources/minerals.md) (`minerals`) -1

## Modifiers

- **Triggered Planet Modifier:**
  - **Potential:**
    - The owner exists
    - **The owner:**
      - Has a drone authority
  - **Modifier:**
    - +200 Technician Drone Jobs

## Potential

Conditions for the district to be available on a planet (`potential`):

- The owner exists
- **The owner:**
  - Is not a Machine Empire
  - Is Assimilator Tech: **no**
  - Is Undine Empire: **no**
- Is Hostile Underground Planet: **no**
- **Any one of:**
  - **All of:**
    - The owner exists
    - **The owner:**
      - Is AI-controlled
    - **None of these:**
      - Planet class is **Unicomplex Section**
      - Planet class is **Class C (Geoinactive)**
      - Planet class is **Class Z (Irradiated)**
      - Planet class is **The Great Link**
      - Has Carrier Flag: Pjem Planet
      - Planet flag *"pjem_planet"* is set
  - **None of these:**
    - Planet class is **Unicomplex Section**
    - Planet class is **Class C (Geoinactive)**
    - Planet class is **Class Z (Irradiated)**
    - Planet class is **Arkship**
    - Has active modifier **Religious Colony**
    - Has active modifier **Museum World**
    - Has active modifier **University Planet**
    - Has active modifier **Fortress World**
    - Planet class is **The Great Link**
    - Has Carrier Flag: Pjem Planet
    - Planet flag *"pjem_planet"* is set

---

[Districts index](https://www.stnewhorizons.org/ai/districts/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
