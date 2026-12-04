# Objects In Space

- **Type:** Anomaly
- **ID:** `STH_orbital_signal_source_1_category`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_orbital_signal_source_1_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_orbital_signal_source_1_category)

## Description

Sensors have detected an object of indeterminate size in orbit of \[From.GetName\].

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `sth_GFX_evt_alienProbe`
- **File:** `STH_minor_anomaly_categories.txt`

## Success Outcomes (3)

When the anomaly is researched successfully, one of these events fires (chosen by weight). Direct follow-up events are listed after "leads to":

- [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.1.md) (`STH_minor_anomaly.1`) (weight: 20 = 87% of the total weight 23) - leads to: [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.2.md) (`STH_minor_anomaly.2`), [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.5.md) (`STH_minor_anomaly.5`)
- [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.3.md) (`STH_minor_anomaly.3`) (weight: 2 = 8.7% of the total weight 23)
- [Objects In Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.4.md) (`STH_minor_anomaly.4`) (weight: 1 = 4.3% of the total weight 23)

## Spawn Chance (where and how often it appears)

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - Is Asteroid: **no**
  - Is Star: **no**
  - Is Artificial Planet: **no**
  - **The source:**
    - **The owner:**
      - **Not:** Country flag *"STH_orbital_signal_source_flag"* is set
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

## Flags set

- `STH_orbital_signal_source_flag`

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
