# Life Signs

- **Type:** Anomaly
- **ID:** `life_frozen_category`
- **Listed in:** [Anomalies > Level 2](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=life_frozen_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=life_frozen_category)

## Description

At first glance this \[Root.GetPlanetMoon\] does not seem capable of supporting living beings, but nevertheless we have detected life signs emanating from somewhere beneath its frozen surface.

## Stats

- **Level:** 2 (difficulty level of the anomaly)
- **Max Once:** No
- **Picture:** `GFX_evt_microscopic_life`
- **File:** `00_anomaly_categories.txt`

## Success Outcomes

None in the data.

## Spawn Chance (where and how often it appears)

- **+3 priority**
- **Blocked** if
  - **The source -> The owner:**
    - **All of:**
      - Has authority type **Machine Intelligence**
      - **Not:** Has civic **Rogue Servitor**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

Full definition (the summary above omits the conditions of some entries):

- **Modifier:**
  - `add = 3`
  - Planet class is **Class D (Dwarf Planet)**
- **Modifier:**
  - `factor = 0`
  - **The source -> The owner:**
    - **All of:**
      - Has authority type **Machine Intelligence**
      - **Not:** Has civic **Rogue Servitor**
  - **The source:**
    - **The owner:**
      - Has Normal Anomalies: **yes**

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
