# STH_war.2002

- **Type:** Event
- **ID:** `STH_war.2002`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2002](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.2002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Set country flag *"sth_war_cooldown"* (2 years)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_war`

## Flags set by this event

`sth_war_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
