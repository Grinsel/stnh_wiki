# STH_shipyards.1007

- **Type:** Event
- **ID:** `STH_shipyards.1007`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1007](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1007)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_shipyards_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Create Ambient Object:**
  - Type: Utopia Planitia Fleet Yards
  - Location: Event Target:Utopia Planitia Planet
- **Last Created Ambient Object:**
  - **Set Location:**
    - **Target:** event_target:utopia_planitia_planet
    - +0 Distance
  - Set Ambient Object Flag: Fed Utopia Planitia

## Flags set by this event

`fed_utopia_planitia`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
