# Distress call picked up on sensors

- **Type:** Anomaly
- **ID:** `sth_derelict_ship_category`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=sth_derelict_ship_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=sth_derelict_ship_category)

## Description

Our listening posts have picked up the distress call coming from a vessel, as of yet there has been no response to any of our attempts to contact the ship.

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `sth_GFX_evt_derelict_ship`
- **File:** `STH_minor_anomaly_categories.txt`

## Success Outcomes

None in the data.

## Spawn Chance (where and how often it appears)

- **+3 priority**
- **Blocked** if
  - **The source -> The owner:**
    - Has authority type **Machine Intelligence** OR Country flag *"the_borg_collective"* is set OR Country flag *"undine_vanguard"* is set

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Planet class is **Class L (Marginal)** OR Planet class is **Class C (Geoinactive)**
- **Modifier:**
  - `factor = 0`
  - **The source -> The owner:**
    - Has authority type **Machine Intelligence** OR Country flag *"the_borg_collective"* is set OR Country flag *"undine_vanguard"* is set

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
