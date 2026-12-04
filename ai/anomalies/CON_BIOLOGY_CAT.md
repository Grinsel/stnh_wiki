# Continental Findings

- **Type:** Anomaly
- **ID:** `CON_BIOLOGY_CAT`
- **Listed in:** [Anomalies > Level 1](index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=CON_BIOLOGY_CAT](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=CON_BIOLOGY_CAT)

## Description

The forests on this planetoid bear promises of interesting finds.

## Stats

- **Level:** 1 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_continental`
- **File:** `02_anomaly_categories.txt`

## Success Outcomes (4)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Sanctuary](../events/anomaly.4095.md) (`anomaly.4095`)
- Base weight: 1

#### Weight changes

- **Blocked** if
  - **The owner:**
    - Has authority type **Machine Intelligence**

### Outcome 2

- Event: [The Rulers of the Water Plains](../events/anomaly.4100.md) (`anomaly.4100`) - leads to: [The Rulers of the Water Plains](../events/anomaly.4103.md) (`anomaly.4103`), [The Rulers of the Water Plains](../events/anomaly.4104.md) (`anomaly.4104`), [Contact Report: Planetary Animalia](../events/story.3.md) (`story.3`)
- Base weight: 1

#### Weight changes

- **Blocked** if
  - **The owner:**
    - Has authority type **Machine Intelligence**

### Outcome 3

- Event: [Lurking in the Dark](../events/anomaly.4115.md) (`anomaly.4115`) - leads to: [Contact Report: Planetary Animalia](../events/story.3.md) (`story.3`)
- Base weight: 1

### Outcome 4

- Event: [Teachings of Traders](../events/anomaly.4150.md) (`anomaly.4150`) - leads to: [Contact Report: Remnants](../events/story.5.md) (`story.5`)
- Base weight: 1

## Spawn Chance (where and how often it appears)

- **+3 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Planet class is **Class M-O (Temperate)**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](index.md) | [All areas](../index.md)
