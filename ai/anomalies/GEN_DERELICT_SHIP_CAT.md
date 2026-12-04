# Distress Signal

- **Type:** Anomaly
- **ID:** `GEN_DERELICT_SHIP_CAT`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=GEN_DERELICT_SHIP_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=GEN_DERELICT_SHIP_CAT)

## Description

Our initial scans have caught an irregular signal reminiscent of our own distress patterns.

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_ship_in_orbit`
- **File:** `02_anomaly_categories.txt`

## Success Outcomes

None in the data.

## Spawn Chance (where and how often it appears)

- **+3 priority**
- **Blocked** if
  - **The source -> The owner:**
    - Has authority type **Machine Intelligence**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Planet class is **Class L (Marginal)** OR Planet class is **Class C (Geoinactive)**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**
- **Modifier:**
  - `factor = 0`
  - **The source -> The owner:**
    - Has authority type **Machine Intelligence**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
