# STH_fix.1000

- **Type:** Event
- **ID:** `STH_fix.1000`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.1000](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.1000)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Trigger Conditions

The event can only fire if:

- Has active modifier **Cloak Detection**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove modifier **"Cloak Detection"**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_exit_battle`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
