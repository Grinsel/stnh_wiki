# Curious DNA Strands

- **Type:** Anomaly
- **ID:** `STH_the_chase_category`
- **Listed in:** [Anomalies > Level 8](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_the_chase_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_the_chase_category)

## Description

Trace DNA strands found nearby appear to bear resemblance to other species found within the galaxy.

## Stats

- **Level:** 8 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `sth_GFX_evt_genetics`
- **File:** `STH_archaeology_anomaly_categories.txt`

## Success Outcomes (2)

When the anomaly is researched successfully, one of these events fires (chosen by weight). Direct follow-up events are listed after "leads to":

- [DNA Strands](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.450.md) (`STH_minor_anomaly.450`) (weight: 80 = 80% of the total weight 100)
- [DNA Strands](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.451.md) (`STH_minor_anomaly.451`) (weight: 20 = 20% of the total weight 100)

## Spawn Chance (where and how often it appears)

- Base priority: 0
- **+25 priority**
- **Blocked** if Is Star: AND Is M Class: AND Global flag *"the_chase_started"* is set

Full definition (the summary above omits the conditions of some entries):

- `base = 0`
- **Modifier:**
  - `add = 25`
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**
  - Years passed: more than 50
- **Modifier:**
  - `factor = 0`
  - Is Star: **yes**
  - Is M Class: **no**
  - Global flag *"the_chase_started"* is set

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
