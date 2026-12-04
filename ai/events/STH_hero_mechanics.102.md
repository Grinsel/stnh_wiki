# STH_hero_mechanics.102

- **Type:** Event
- **ID:** `STH_hero_mechanics.102`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.102](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Has trait **Fleet Captain**
  - Has trait **Commodore** OR Has trait **Rear Admiral** OR Has trait **Fleet Admiral**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - Lose trait: **Fleet Captain**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_level_up`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
