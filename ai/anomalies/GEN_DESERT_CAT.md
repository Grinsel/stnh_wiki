# Dunes

- **Type:** Anomaly
- **ID:** `GEN_DESERT_CAT`
- **Listed in:** [Anomalies > Level 3](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=GEN_DESERT_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=GEN_DESERT_CAT)

## Description

The atmosphere of \[Root.GetName\] is extremely thin, and yet something not unlike wind seems to agitate the seas of sand that make up its surface.

## Stats

- **Level:** 3 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_landing_ship`
- **File:** `01_anomaly_categories.txt`

## Success Outcomes (3)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Taking Stock](https://www.stnewhorizons.org/ai/events/anomaly.3035.md) (`anomaly.3035`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **The leader:**
    - Has trait **Meticulous** OR Has trait **Carefree**
  - **The owner:**
    - **Resource Stockpile Compare:**
      - Resource: Energy Credits
      - Value: at least 50

### Outcome 2

- Event: [Stay Calm](https://www.stnewhorizons.org/ai/events/anomaly.3135.md) (`anomaly.3135`)
- Base weight: 1

### Outcome 3

- Event: [Head in the Sand](https://www.stnewhorizons.org/ai/events/anomaly.3060.md) (`anomaly.3060`) - leads to: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- Base weight: 1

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
