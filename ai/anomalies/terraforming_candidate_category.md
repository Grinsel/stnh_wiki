# Ancient Signs of Life

- **Type:** Anomaly
- **ID:** `terraforming_candidate_category`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=terraforming_candidate_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=terraforming_candidate_category)

## Description

This barren and lifeless world is showing signs of once having supported a biosphere.

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_drilling_for_gas`
- **File:** `00_anomaly_categories.txt`

## Success Outcomes (1)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Terraforming Candidate Discovered](https://www.stnewhorizons.org/ai/events/anomaly.2575.md) (`anomaly.2575`)
- Base weight: 1

#### Weight changes

- Max Once: **no**

## Spawn Chance (where and how often it appears)

- **+2 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 2`
  - *Never*
  - **Not:** Has active modifier **Terraforming Candidate**
  - Planet class is **Class D (Geomorteus)** OR Planet class is **Class C (Geoinactive)**
  - Planet Size: more than 9
  - Planet Size: fewer than 26
  - **The star system:**
    - **None of these:**
      - Star class is **Black Hole**
      - Star class is **Neutron Star**
      - Star class is **Pulsar**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
