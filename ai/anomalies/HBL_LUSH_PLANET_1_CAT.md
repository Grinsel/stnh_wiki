# A Lush Planet

- **Type:** Anomaly
- **ID:** `HBL_LUSH_PLANET_1_CAT`
- **Listed in:** [Anomalies > Level 4](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=HBL_LUSH_PLANET_1_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=HBL_LUSH_PLANET_1_CAT)

## Description

\[Root.GetName\] is exceptionally green, and preliminary scans indicate that there might be several articles of interest on the surface.

## Stats

- **Level:** 4 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_medieval_alien_civilization`
- **File:** `01_anomaly_categories.txt`

## Success Outcomes (4)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Gossiping Planets](https://www.stnewhorizons.org/ai/events/anomaly.85.md) (`anomaly.85`)
- Base weight: 1

### Outcome 2

- Event: [Grasping Vines](https://www.stnewhorizons.org/ai/events/anomaly.90.md) (`anomaly.90`) - leads to: [Contact Report: Simple Forms of Life](https://www.stnewhorizons.org/ai/events/story.1.md) (`story.1`)
- Base weight: 1

### Outcome 3

- Event: [Voices From the Past](https://www.stnewhorizons.org/ai/events/anomaly.110.md) (`anomaly.110`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **The owner:**
    - Country flag *"human_1"* is set OR Country flag *"human_2"* is set OR Species Portrait: Human
    - **Not:** Country flag *"found_voyager"* is set

### Outcome 4

- Event: [Debate and Discussion](https://www.stnewhorizons.org/ai/events/anomaly.3130.md) (`anomaly.3130`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **The owner -> The capital planet:**
    - Colony Age: more than 240
  - **The owner:**
    - **Not:** Country flag *"SA"* is set

## Spawn Chance (where and how often it appears)

- **+3 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Planet class is **Class M-O (Temperate)** OR Planet class is **Class M (Tropical)**
  - **Any one of:**
    - **Any System:**
      - Star flag *"com_sol"* is set OR Star flag *"nuked_sol"* is set
    - **For any country where:**
      - Country flag *"human_1"* is set OR Country flag *"humans_early_space_age"* is set
  - **FROM:**
    - **The owner:**
      - **None of the following:**
        - Country flag *"found_voyager"* is set
        - Country flag *"found_pioneer"* is set
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
