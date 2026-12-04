# Mirror, Mirror

- **Type:** Anomaly
- **ID:** `STH_mirrorMirror_category`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_mirrorMirror_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_mirrorMirror_category)

## Description

We have found a planet worth exploring, but an ion storm is quickly moving in.

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** Yes (unique: can only appear once per game)
- **Picture:** `GFX_evt_ship_in_orbit`
- **File:** `STH_anomaly_categories.txt`

## Success Outcomes (3)

When the anomaly is researched successfully, one of these events fires (chosen by weight). Direct follow-up events are listed after "leads to":

- [`STH_mirrorMirror_event.1000`](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1000.md) (weight: 20 = 87% of the total weight 23) - leads to: [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.1.md) (`STH_mirrorMirror_event.1`), [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.10.md) (`STH_mirrorMirror_event.10`)
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.9.md) (`STH_mirrorMirror_event.9`) (weight: 2 = 8.7% of the total weight 23)
- [Mirror, Mirror](https://www.stnewhorizons.org/ai/events/STH_mirrorMirror_event.9.md) (`STH_mirrorMirror_event.9`) (weight: 1 = 4.3% of the total weight 23)

## Spawn Chance (where and how often it appears)

- **+10 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 10`
  - Is Asteroid: **no**
  - Is Star: **no**
  - **The source:**
    - **The owner:**
      - **Not:** Country flag *"terran_empire"* is set
      - Has Transporters: **yes**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
