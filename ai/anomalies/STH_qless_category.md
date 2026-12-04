# Gravitational Anomaly

- **Type:** Anomaly
- **ID:** `STH_qless_category`
- **Listed in:** [Anomalies > Level 1](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_qless_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_qless_category)

## Description

Scans of \[ROOT.GetName\] show a far greater variability in the gravitational field than would be expected of an asteroid of this size and type. Such readings are normally associated with valuable exotic-matter crystalline deposits.

## Stats

- **Level:** 1 (difficulty level of the anomaly)
- **Max Once:** Yes (unique: can only appear once per game)
- **Picture:** `sth_GFX_evt_doomsday_remnant`
- **File:** `STH_minor_anomaly_categories.txt`

## Success Outcomes (3)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Gravitational Anomaly](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.200.md) (`STH_minor_anomaly.200`)
- Base weight: 60

### Outcome 2

- Event: [Gravitational Anomaly](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.201.md) (`STH_minor_anomaly.201`)
- Base weight: 15

### Outcome 3

- Event: [Gravitational Anomaly](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.202.md) (`STH_minor_anomaly.202`)
- Base weight: 0

#### Weight changes

- **+25 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 25`
  - **The owner:**
    - **Not:** Country flag *"spaceborn_alien_egg_events"* is set

## Spawn Chance (where and how often it appears)

- **+2 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 2`
  - Is Asteroid: **yes**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
