# Chroniton Pulses

- **Type:** Anomaly
- **ID:** `STH_chroniton_pulses_1_category`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_chroniton_pulses_1_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_chroniton_pulses_1_category)

## Description

Sensors have detected an usual series of chroniton pulses originating from the surface of \[From.GetName\].

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `sth_GFX_evt_spaceBackground`
- **File:** `STH_archaeology_anomaly_categories.txt`

## Success Outcomes (7)

When the anomaly is researched successfully, one of these events fires (chosen by weight; some weights depend on conditions). Direct follow-up events are listed after "leads to":

### Outcome 1

- Event: [Chroniton Pulses](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.300.md) (`STH_minor_anomaly.300`)
- Base weight: 20

### Outcome 2

- Event: [Chroniton Pulses](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.301.md) (`STH_minor_anomaly.301`)
- Base weight: 20

### Outcome 3

- Event: [Chroniton Pulses](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.302.md) (`STH_minor_anomaly.302`)
- Base weight: 20

### Outcome 4

- Event: [Chroniton Pulses](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.305.md) (`STH_minor_anomaly.305`)
- Base weight: 10

#### Weight changes

- **Blocked** if Global flag *"ship_out_of_time"* is set

### Outcome 5

- Event: [Chroniton Pulses](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.306.md) (`STH_minor_anomaly.306`)
- Base weight: 10

#### Weight changes

- **Blocked** if Global flag *"abronath1"* is set

### Outcome 6

- Event: [Chroniton Pulses](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.307.md) (`STH_minor_anomaly.307`)
- Base weight: 10

#### Weight changes

- **Blocked** if Global flag *"abronath2"* is set

### Outcome 7

- Event: [Chroniton Pulses](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.308.md) (`STH_minor_anomaly.308`)
- Base weight: 10

#### Weight changes

- **Blocked** if Global flag *"abronath3"* is set

## Spawn Chance (where and how often it appears)

- **+1 priority**
- **Blocked** if Is Star:

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 1`
  - **None of the following:**
    - **Any one of:**
      - Planet class is **Class G Star**
      - Planet class is **Class A Star**
      - Planet class is **Class B Star**
      - Planet class is **Class K Star**
      - Planet class is **Class M Star**
      - Planet class is **Brown Dwarf**
      - Planet class is **Class F star**
  - Is Star: **no**
  - Is Artificial Planet: **no**
  - Is Gas Giant: **no**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**
- **Modifier:**
  - `factor = 0`
  - Is Star: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
