# Mineral Cluster

- **Type:** Anomaly
- **ID:** `AST_CLUSTER_CAT`
- **Listed in:** [Anomalies > Level 3](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=AST_CLUSTER_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=AST_CLUSTER_CAT)

## Description

An unusually deliberate, geometric configuration of minerals drifts through the debris belt by \[Root.GetName\], and is possibly of alien origin.

## Stats

- **Level:** 3 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_mining_station`
- **File:** `01_anomaly_categories.txt`

## Success Outcomes (4)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Careless Pawing](https://www.stnewhorizons.org/ai/events/anomaly.3000.md) (`anomaly.3000`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **The leader:**
    - **None of these:**
      - Has trait **Carefree**
      - Has trait **Meticulous**

### Outcome 2

- Event: [Gilded Cage](https://www.stnewhorizons.org/ai/events/anomaly.3005.md) (`anomaly.3005`) - leads to: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **The leader:**
    - **None of the following:**
      - Has trait **Expertise: Voidcraft**
      - Has trait **Expertise: Materials**
      - Has trait **Expertise: Propulsion**
      - Has trait **Expertise: Industry**
      - Has trait **Expertise: Field Manipulation**
      - Has trait **Expertise: Particles**
      - Has trait **Expertise: Psionics**
      - Has trait **Expertise: Computing**
      - Has trait **Expertise: New Worlds**
      - Has trait **Expertise: Statecraft**
      - Has trait **Expertise: Biology**
      - Has trait **Expertise: Military Theory**

### Outcome 3

- Event: [Crystal Codex](https://www.stnewhorizons.org/ai/events/anomaly.3010.md) (`anomaly.3010`) - leads to: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- Base weight: 1

### Outcome 4

- Event: [The Prince](https://www.stnewhorizons.org/ai/events/anomaly.3085.md) (`anomaly.3085`)
- Base weight: 0

#### Weight changes

- **+1 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **The owner:**
    - **For any relation where:**
      - Country type is **Fail text**
      - Has communications with The previous scope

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
