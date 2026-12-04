# A Feel For Steel

- **Type:** Anomaly
- **ID:** `GEN_OLD_WAR_CAT`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=GEN_OLD_WAR_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=GEN_OLD_WAR_CAT)

## Description

The mineral composition of \[Root.GetName\] does not match projections.

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_ship_in_orbit`
- **File:** `02_anomaly_categories.txt`

## Success Outcomes (2)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Leviathan Down](https://www.stnewhorizons.org/ai/events/anomaly.4020.md) (`anomaly.4020`) - leads to: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- Base weight: 1

### Outcome 2

- Event: [Teachings of Warriors](https://www.stnewhorizons.org/ai/events/anomaly.4165.md) (`anomaly.4165`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **The owner:**
    - **Not:** Has **Gestalt Consciousness** ethic

## Spawn Chance (where and how often it appears)

- **+3 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Planet class is **Class L (Marginal)** OR Planet class is **Class Z (Irradiated)** OR Planet class is **Class N (Hot Reducing)**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
