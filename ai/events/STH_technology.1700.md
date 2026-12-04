# STH_technology.1700

- **Type:** Event
- **ID:** `STH_technology.1700`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1700](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1700)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set
  - Is player-controlled
- Ship class is **Military Ship**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set First Ship Nx Reg: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_ship_built`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
