# Asteroid Waves

- **Type:** Anomaly
- **ID:** `AST_WAVELENGTHS_1_CAT`
- **Listed in:** [Anomalies > Level 1](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=AST_WAVELENGTHS_1_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=AST_WAVELENGTHS_1_CAT)

## Description

The asteroid \[Root.GetName\] is emitting some form of radiation in controlled bursts. Is someone - something - trying to communicate with us?

## Stats

- **Level:** 1 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_mining_station`
- **File:** `01_anomaly_categories.txt`

## Success Outcomes (4)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Rock Brain](https://www.stnewhorizons.org/ai/events/anomaly.75.md) (`anomaly.75`) - leads to: [Rock Migraine](https://www.stnewhorizons.org/ai/events/anomaly.80.md) (`anomaly.80`)
- Base weight: 1

### Outcome 2

- Event: [Cell Cells](https://www.stnewhorizons.org/ai/events/anomaly.115.md) (`anomaly.115`) - leads to: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- Base weight: 1

### Outcome 3

- Event: [Gravity Crush](https://www.stnewhorizons.org/ai/events/anomaly.130.md) (`anomaly.130`)
- Base weight: 1

### Outcome 4

- Event: [Illicit Communications](https://www.stnewhorizons.org/ai/events/anomaly.3065.md) (`anomaly.3065`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **The leader:**
    - **Any one of:**
      - **None of these:**
        - Has trait **Expertise: Statecraft**
        - **The species:**
          - Has trait **Machine**
      - **All of:**
        - **Not:** Has trait **Expertise: Biology**
        - **The species:**
          - Has trait **Machine**
  - **The owner:**
    - Country flag *"birth_of_piracy"* is set

## Spawn Chance (where and how often it appears)

- **+3 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Is Asteroid: **yes**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
