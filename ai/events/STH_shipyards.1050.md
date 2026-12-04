# STH_shipyards.1050

- **Type:** Event
- **ID:** `STH_shipyards.1050`
- **Listed in:** [Events > STH_shipyards](https://www.stnewhorizons.org/ai/events/groups/sth-shipyards.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1050](https://www.stnewhorizons.org/events.html?namespace=STH_shipyards&selectedEvent=STH_shipyards.1050)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_shipyards` (faction: generic, category: misc, 125 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_naval_shipyards_events.txt`

## Trigger Conditions

The event can only fire if:

- **Or:**
  - Country flag *"starfleet_naval_museum_country"* is set
  - **FROM:**
    - Country flag *"starfleet_naval_museum_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Establish Communications No Message: FROM

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
