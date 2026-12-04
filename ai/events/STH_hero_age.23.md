# STH_hero_age.23

- **Type:** Event
- **ID:** `STH_hero_age.23`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.23](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**
- **For any owned leader where:**
  - Leader flag *"jeanlucPicard"* is set
- Years passed: more than 202

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"jeanlucPicard"* is set
  - Change Leader Portrait: Picard
  - **If the following is true:**
    - Has Total Skill: at least 7
    - **Not:** Has trait **Rear Admiral**
  - **Then do:**
    - Gain trait: **Rear Admiral**

## Triggered By (1)

Events that fire this event:

- [`STH_fix.46`](https://www.stnewhorizons.org/ai/events/STH_fix.46.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_fix.46`](https://www.stnewhorizons.org/ai/events/STH_fix.46.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.46`](https://www.stnewhorizons.org/ai/events/STH_fix.46.md)
- depth 1: [`STH_hero_age.23`](https://www.stnewhorizons.org/ai/events/STH_hero_age.23.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
