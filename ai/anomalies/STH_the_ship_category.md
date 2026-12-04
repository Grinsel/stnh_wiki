# The Ship

- **Type:** Anomaly
- **ID:** `STH_the_ship_category`
- **Listed in:** [Anomalies > Level 3](https://www.stnewhorizons.org/ai/anomalies/index.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_the_ship_category](https://www.stnewhorizons.org/exploration.html?tab=anomalies&select=STH_the_ship_category)

## Description

An alien warship has crashed on the surface of \[Root.GetName\].

## Stats

- **Level:** 3 (difficulty level of the anomaly)
- **Max Once:** Yes (unique: can only appear once per game)
- **Picture:** `sth_GFX_evt_theShip1`
- **File:** `STH_anomaly_categories.txt`

## Success Outcomes (3)

When the anomaly is researched successfully, one of these events fires (chosen by weight). Direct follow-up events are listed after "leads to":

- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2020.md) (`STH_dominion_flavour.2020`) (weight: 20 = 87% of the total weight 23) - leads to: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2021.md) (`STH_dominion_flavour.2021`), [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2024.md) (`STH_dominion_flavour.2024`)
- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2010.md) (`STH_dominion_flavour.2010`) (weight: 2 = 8.7% of the total weight 23)
- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2010.md) (`STH_dominion_flavour.2010`) (weight: 1 = 4.3% of the total weight 23)

## Spawn Chance (where and how often it appears)

- Base priority: 5
- **Blocked** if
  - **The source:**
    - **The owner:**
      - Is AI-controlled
- **Blocked** if
  - Years passed: at most 200
- **More likely (x100)** if Global flag *"bajoran_wormhole_discovered"* is set

---

[Anomalies index](https://www.stnewhorizons.org/ai/anomalies/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
