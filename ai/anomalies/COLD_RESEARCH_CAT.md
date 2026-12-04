# Cold Hard Potential

- **Type:** Anomaly
- **ID:** `COLD_RESEARCH_CAT`
- **Listed in:** [Anomalies > Level 3](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=COLD_RESEARCH_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=COLD_RESEARCH_CAT)

## Description

Our Science Officer has found an anomaly. It will require extensive probing, but could garner a substantial find.

## Stats

- **Level:** 3 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_tundra`
- **File:** `02_anomaly_categories.txt`

## Success Outcomes (4)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Diamond in the Rough](https://www.stnewhorizons.org/ai/events/anomaly.4055.md) (`anomaly.4055`)
- Base weight: 1

#### Weight changes

- **Blocked** if
  - **The owner:**
    - Has **Gestalt Consciousness** ethic

### Outcome 2

- Event: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4075.md) (`anomaly.4075`) - leads to: [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4076.md) (`anomaly.4076`), [Strength from Small Places](https://www.stnewhorizons.org/ai/events/anomaly.4077.md) (`anomaly.4077`), [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`)
- Base weight: 1

### Outcome 3

- Event: [Explosions in the Sky](https://www.stnewhorizons.org/ai/events/anomaly.4120.md) (`anomaly.4120`)
- Base weight: 1

#### Weight changes

- **Blocked** if
  - **The owner:**
    - Has **Gestalt Consciousness** ethic

### Outcome 4

- Event: [Teachings of Explorers](https://www.stnewhorizons.org/ai/events/anomaly.4140.md) (`anomaly.4140`) - leads to: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- Base weight: 1

#### Weight changes

- **Blocked** if
  - **The owner:**
    - Has **Gestalt Consciousness** ethic

## Spawn Chance (where and how often it appears)

- **+3 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Planet class is **Class D (Dwarf Planet)** OR Planet class is **Class L (Marginal)** OR Planet class is **Class C (Geoinactive)**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
