# Alien Ruins

- **Type:** Anomaly
- **ID:** `STH_changelingObelisk_category`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_changelingObelisk_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_changelingObelisk_category)

## Description

Sensors have detected evidence of alien ruins on the surface of \[From.GetName\].

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `sth_GFX_evt_changelingObelisk`
- **File:** `STH_minor_anomaly_categories.txt`

## Success Outcomes (1)

When the anomaly is researched successfully, one of these events fires (chosen by weight). Direct follow-up events are listed after "leads to":

- [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.100.md) (`STH_minor_anomaly.100`) (weight: 20 = 100% of the total weight 20) - leads to: [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.101.md) (`STH_minor_anomaly.101`), [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.102.md) (`STH_minor_anomaly.102`), [Alien Ruins](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.103.md) (`STH_minor_anomaly.103`)

## Spawn Chance (where and how often it appears)

- **+10 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 10`
  - Is Colonizeable Planet: **yes**
  - Target "foundersHomeworld" exists
  - **Distance:**
    - Source: Event Target:FoundersHomeworld
    - Type: Euclidean
    - Min Distance: at least 50
    - Max Distance: at most 500
  - **The source:**
    - **The owner:**
      - **Not:** Country flag *"STH_changelingObelisk_flag"* is set
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

## Flags set

- `STH_changelingObelisk_flag`

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
