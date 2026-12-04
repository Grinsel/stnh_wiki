# Sleeping Dogs

- **Type:** Anomaly
- **ID:** `STH_sleepingDogs_category`
- **Listed in:** [Anomalies > Level 3](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_sleepingDogs_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_sleepingDogs_category)

## Description

After launching a Class V probe we have detected a damaged ship in \[From.GetName\]'s atmosphere. The vessel appears to be in distress.

## Stats

- **Level:** 3 (difficulty level of the anomaly)
- **Max Once:** Yes (unique: can only appear once per game)
- **Picture:** `GFX_evt_ship_in_orbit`
- **File:** `STH_anomaly_categories.txt`

## Success Outcomes (3)

When the anomaly is researched successfully, one of these events fires (chosen by weight). Direct follow-up events are listed after "leads to":

- [Sleeping Dogs](https://www.stnewhorizons.org/ai/events/STH_sleepingDogs_event.1.md) (`STH_sleepingDogs_event.1`) (weight: 20 = 87% of the total weight 23)
- [Sleeping Dogs](https://www.stnewhorizons.org/ai/events/STH_sleepingDogs_fail.1.md) (`STH_sleepingDogs_fail.1`) (weight: 2 = 8.7% of the total weight 23)
- [Sleeping Dogs](https://www.stnewhorizons.org/ai/events/STH_sleepingDogs_fail.2.md) (`STH_sleepingDogs_fail.2`) (weight: 1 = 4.3% of the total weight 23)

## Spawn Chance (where and how often it appears)

- **+10 priority**
- **+0 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 10`
  - Is Gas Giant: **yes**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**
- **Modifier:**
  - `add = 0`
  - **The source:**
    - **The owner:**
      - Country flag *"klingon_empire"* is set

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
