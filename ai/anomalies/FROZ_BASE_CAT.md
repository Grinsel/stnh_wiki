# Cold Wastes

- **Type:** Anomaly
- **ID:** `FROZ_BASE_CAT`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=FROZ_BASE_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=FROZ_BASE_CAT)

## Description

Sensors pick up unexpected activity from an isolated point on \[Root.GetName\]'s frozen surface.

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_outpost`
- **File:** `01_anomaly_categories.txt`

## Success Outcomes (2)

When the anomaly is researched successfully, one of these events fires (chosen by weight). Direct follow-up events are listed after "leads to":

- [The Exile](https://www.stnewhorizons.org/ai/events/anomaly.170.md) (`anomaly.170`) (weight: 1 = 50% of the total weight 2) - leads to: [Cold and Empty](https://www.stnewhorizons.org/ai/events/anomaly.171.md) (`anomaly.171`), [Down Below](https://www.stnewhorizons.org/ai/events/anomaly.172.md) (`anomaly.172`)
- [Salty](https://www.stnewhorizons.org/ai/events/anomaly.175.md) (`anomaly.175`) (weight: 1 = 50% of the total weight 2)

## Spawn Chance (where and how often it appears)

- **+3 priority**
- **Blocked** if
  - **The source -> The owner:**
    - Has **Gestalt Consciousness** ethic

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Planet class is **Class D (Dwarf Planet)**
  - **FROM:**
    - **The owner:**
      - **Not:** Country flag *"FROZ_BASE_FLAG"* is set
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**
- **Modifier:**
  - `factor = 0`
  - **The source -> The owner:**
    - Has **Gestalt Consciousness** ethic

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
