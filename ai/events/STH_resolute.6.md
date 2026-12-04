# STH_resolute.6

- **Type:** Event
- **ID:** `STH_resolute.6`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.6](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.6)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_resolute_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this globally as target *"resolute_rescue_ship_leader"*
  - +350 Add Experience
- Set ship flag *"resolute_rescue_ship"*
- Remember this globally as target *"resolute_rescue_ship"*

## Flags set by this event

`resolute_rescue_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
