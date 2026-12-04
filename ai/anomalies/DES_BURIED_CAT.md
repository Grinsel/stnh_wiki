# Buried in the Sand

- **Type:** Anomaly
- **ID:** `DES_BURIED_CAT`
- **Listed in:** [Anomalies > Level 4](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=DES_BURIED_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=DES_BURIED_CAT)

## Description

The desert planet \[Root.GetName\] seems to conceal some buried secrets.

## Stats

- **Level:** 4 (difficulty level of the anomaly)
- **Max Once:** Yes (unique: can only appear once per game)
- **Picture:** `GFX_evt_desert`
- **File:** `02_anomaly_categories.txt`

## Success Outcomes (2)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [The Servants of Sand](https://www.stnewhorizons.org/ai/events/anomaly.4030.md) (`anomaly.4030`) - leads to: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- Base weight: 1

### Outcome 2

- Event: [Teachings of Settlers](https://www.stnewhorizons.org/ai/events/anomaly.4135.md) (`anomaly.4135`) - leads to: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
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
  - Planet class is **Class M-H (Torrid)**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
