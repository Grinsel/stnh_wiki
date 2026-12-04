# STH_fix.46

- **Type:** Event
- **ID:** `STH_fix.46`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.46](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.46)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"jeanlucPicard"* is set
  - Change Leader Portrait: Picard / Shinzon
- ***Behind the scenes:***
  - Trigger event [STH_hero_age.23](https://www.stnewhorizons.org/ai/events/STH_hero_age.23.md) after 9500 days (random delay up to 360 days)

## Triggers (1)

Events this event fires:

- [`STH_hero_age.23`](https://www.stnewhorizons.org/ai/events/STH_hero_age.23.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_fix.46`](https://www.stnewhorizons.org/ai/events/STH_fix.46.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.46`](https://www.stnewhorizons.org/ai/events/STH_fix.46.md) <- **this event**
- depth 1: [`STH_hero_age.23`](https://www.stnewhorizons.org/ai/events/STH_hero_age.23.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
