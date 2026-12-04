# Planetary Survey

- **Type:** Anomaly
- **ID:** `STH_the_hundred_category`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_the_hundred_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_the_hundred_category)

## Description

\[From.GetName\] appears to possess no unusual properties, however an extensive survey will be needed to confirm this.

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `sth_GFX_evt_the_hundred_1`
- **File:** `STH_anomaly_categories.txt`

## Success Outcomes (3)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.105.md) (`STH_dominion_story.105`)
- Base weight: 10

#### Weight changes

- **Blocked** if
  - **The owner:**
    - Has Normal Anomalies: **no**

### Outcome 2

- Event: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.101.md) (`STH_dominion_story.101`)
- Base weight: 20

#### Weight changes

- **Blocked** if
  - **The owner:**
    - Has Normal Anomalies: **yes**

### Outcome 3

- Event: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.100.md) (`STH_dominion_story.100`)
- Base weight: 3

#### Weight changes

- **Blocked** if
  - **The owner:**
    - Has Normal Anomalies: **yes**

## Spawn Chance (where and how often it appears)

- **+10 priority**
- **Blocked** if Is Star:

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 10`
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**
- **Modifier:**
  - `factor = 0`
  - Is Star: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
