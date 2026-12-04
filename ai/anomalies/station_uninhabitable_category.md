# Space Station

- **Type:** Anomaly
- **ID:** `station_uninhabitable_category`
- **Listed in:** [Anomalies > Level 1](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=station_uninhabitable_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=station_uninhabitable_category)

## Description

As this \[Root.GetPlanetMoon\] was surveyed, a small nearby space station used its orbital thrusters in a vain attempt to hide from our Science Ship. What are they hiding?

## Stats

- **Level:** 1 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_space_station`
- **File:** `00_anomaly_categories.txt`

## Success Outcomes

None in the data.

## Spawn Chance (where and how often it appears)

- **+5 priority**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 5`
  - Uninhabitable Regular Planet: **yes**
  - Num Minerals: more than 0
  - space_owner exists
  - **Space Owner:**
    - Is the same as The source -> The owner
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
