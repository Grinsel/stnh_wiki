# STH_starbase_doctrine.1

- **Type:** Event
- **ID:** `STH_starbase_doctrine.1`
- **Listed in:** [Events > STH_starbase_doctrine](https://www.stnewhorizons.org/ai/events/groups/sth-starbase-doctrine.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_starbase_doctrine&selectedEvent=STH_starbase_doctrine.1](https://www.stnewhorizons.org/events.html?namespace=STH_starbase_doctrine&selectedEvent=STH_starbase_doctrine.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_starbase_doctrine` (faction: generic, category: misc, 3 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_starbase_doctrine_events.txt`

## Trigger Conditions

The event can only fire if:

- Last Changed Policy: Starbase Doctrine

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Sth Refresh Starbase Doctrine: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_policy_changed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
