# Debris Field

- **Type:** Anomaly
- **ID:** `AST_DEBRIS_FIELD_1_CAT`
- **Listed in:** [Anomalies > Level 3](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=AST_DEBRIS_FIELD_1_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=AST_DEBRIS_FIELD_1_CAT)

## Description

Sensors report a number of possible points of interest within the dense debris field surrounding \[Root.GetName\].

## Stats

- **Level:** 3 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_mining_station`
- **File:** `01_anomaly_categories.txt`

## Success Outcomes (4)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Important to Someone Else](https://www.stnewhorizons.org/ai/events/anomaly.95.md) (`anomaly.95`) - leads to: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **Any System:**
    - Star flag *"com_sol"* is set OR Star flag *"nuked_sol"* is set
  - **For any country where:**
    - Is Stnh Primative: **yes**
    - Country flag *"humans_early_space_age"* is set
  - **The owner:**
    - **None of these:**
      - Species Portrait: Human
      - Country flag *"human_1"* is set
      - Country flag *"human_2"* is set
      - Country flag *"found_pioneer"* is set
      - Country flag *"found_voyager"* is set

### Outcome 2

- Event: [Catching up with a Pioneer](https://www.stnewhorizons.org/ai/events/anomaly.100.md) (`anomaly.100`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **The owner:**
    - Country flag *"human_1"* is set OR Country flag *"human_2"* is set OR Species Portrait: Human
    - **Not:** Country flag *"found_pioneer"* is set

### Outcome 3

- Event: [Old-Timey Tunes](https://www.stnewhorizons.org/ai/events/anomaly.105.md) (`anomaly.105`) - leads to: [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **Any System:**
    - Star flag *"com_sol"* is set OR Star flag *"nuked_sol"* is set
  - **The owner:**
    - **None of these:**
      - Species Portrait: Human
      - Country flag *"human_1"* is set
      - Country flag *"human_2"* is set
      - Country flag *"found_pioneer"* is set
      - Country flag *"found_voyager"* is set

### Outcome 4

- Event: [Pirate Exiles](https://www.stnewhorizons.org/ai/events/anomaly.3040.md) (`anomaly.3040`)
- Base weight: 1

## Spawn Chance (where and how often it appears)

- **+3 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Is Asteroid: **yes**
  - **Any one of:**
    - **Any System:**
      - Star flag *"com_sol"* is set OR Star flag *"nuked_sol"* is set
    - **For any country where:**
      - Country flag *"human_1"* is set OR Country flag *"humans_early_space_age"* is set
  - **FROM:**
    - **The owner:**
      - **None of these:**
        - Country flag *"found_voyager"* is set
        - Country flag *"found_pioneer"* is set
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
