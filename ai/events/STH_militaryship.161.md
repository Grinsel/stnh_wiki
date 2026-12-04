# Outpost saved

- **Type:** Event
- **ID:** `STH_militaryship.161`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.161](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.161)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Outpost saved (text key `STH_militaryship.161.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starbase74` ([image](https://www.stnewhorizons.org/pictures/starbase74.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

\[external_starbase_country.GetName\] are thankful for our prompt assistance and for saving the crew on the station, they have offered a small reward and their opinion of us have risen thanks to the efforts of our fleet.

## Options (1)

1. Good News.

## Option 1 of 1: Good News.

Button text key: `sth_good_news`

### Effects

- Gain Influence +200, Minerals +50, Deuterium +10
- **Target "external starbase country":**
  - Apply opinion modifier *"opinion_crew_saved"* towards The root scope -> The owner

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
