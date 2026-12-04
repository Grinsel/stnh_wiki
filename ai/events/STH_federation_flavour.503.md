# STH_federation_flavour.503

- **Type:** Event
- **ID:** `STH_federation_flavour.503`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.503](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.503)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 30
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 15
- Has Normal Events: **yes**
- Is player-controlled
- Is at peace
- **Not:** Country flag *"hadAnboJytsu_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Is In Combat: **no**
    - The leader exists
    - **The leader:**
      - **Not:** Leader flag *"hadAnboJytsu"* is set
      - **The species:**
        - Species class is **Humanoid**
  - Trigger event [STH_federation_flavour.500](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.500.md) after 60 days (random delay up to 10 days)
  - **The owner:**
    - Set country flag *"hadAnboJytsu_cooldown"* (4000 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Triggers (1)

Events this event fires:

- [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.500.md) (`STH_federation_flavour.500`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_federation_flavour.503`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.503.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_flavour.503`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.503.md) <- **this event**
- depth 1: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.500.md) (`STH_federation_flavour.500`)
- depth 2: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.501.md) (`STH_federation_flavour.501`)
- depth 2: [Anbo-jytsu](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.502.md) (`STH_federation_flavour.502`)

## Flags set by this event

`hadAnboJytsu_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
