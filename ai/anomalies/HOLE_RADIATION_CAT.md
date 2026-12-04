# Rainbow in the Dark

- **Type:** Anomaly
- **ID:** `HOLE_RADIATION_CAT`
- **Listed in:** [Anomalies > Level 5](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=HOLE_RADIATION_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=HOLE_RADIATION_CAT)

## Description

Sensors pick up unusual readings in the vicinity of \[Root.GetName\] - readings that are hard to explain being this close to a black hole.

## Stats

- **Level:** 5 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_black_hole`
- **File:** `01_anomaly_categories.txt`

## Success Outcomes (2)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Down the Drain](https://www.stnewhorizons.org/ai/events/anomaly.3070.md) (`anomaly.3070`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **The leader:**
    - **None of these:**
      - Has trait **Paranoid**
      - **The species:**
        - Has trait **Hive-Minded**

### Outcome 2

- Event: [Peddling Radiation](https://www.stnewhorizons.org/ai/events/anomaly.3075.md) (`anomaly.3075`)
- Base weight: 1

## Spawn Chance (where and how often it appears)

- **+3 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Star class is **Black Hole**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
