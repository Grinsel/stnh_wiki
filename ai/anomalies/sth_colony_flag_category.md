# One Small Step

- **Type:** Anomaly
- **ID:** `sth_colony_flag_category`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=sth_colony_flag_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=sth_colony_flag_category)

## Description

Our scans have detected the faint trace of some of our earliest space-age technology on this world.

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `sth_GFX_evt_planet_landing`
- **File:** `STH_minor_anomaly_categories.txt`

## Success Outcomes

None in the data.

## Spawn Chance (where and how often it appears)

- **+3 priority**
- **Blocked** if
  - **The source -> The owner:**
    - Has authority type **Machine Intelligence** OR Country flag *"the_borg_collective"* is set OR Country flag *"undine_vanguard"* is set
- **Blocked** if
  - **The source -> The owner:**
    - Has Specimen: Ancient Flag

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - **Any one of:**
    - Has Carrier Flag: Sol Earth Luna
    - Has Carrier Flag: Sol Mars
    - Has Carrier Flag: Sol Titan
    - Has Carrier Flag: Boreth Planet
    - Has Carrier Flag: QonosSystemPraxis
    - Has Carrier Flag: Planet Remus
    - Has Carrier Flag: Planet Jeraddo
    - Has Carrier Flag: Planet Hutet
    - Has Carrier Flag: Planet Weytahn
- **Modifier:**
  - `factor = 0`
  - **The source -> The owner:**
    - Has authority type **Machine Intelligence** OR Country flag *"the_borg_collective"* is set OR Country flag *"undine_vanguard"* is set
- **Modifier:**
  - `factor = 0`
  - **The source -> The owner:**
    - Has Specimen: Ancient Flag

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
