# STH_technology.1721

- **Type:** Event
- **ID:** `STH_technology.1721`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1721](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.1721)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- Last Increased Tech: Holographic Chameleon Projection
- Has First Contact Dlc: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Give Technology:**
  - Tech: Graviton Field Emitting Pylons
  - Message: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
