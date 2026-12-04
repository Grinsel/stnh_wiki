# STH_relics_flavour.2000

- **Type:** Event
- **ID:** `STH_relics_flavour.2000`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2000](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_relics_flavour.txt`

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 75
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 45
- Target "vulcan high command" exists
- Has communications with Target "vulcan high command"
- **Opinion Level:**
  - Who: Event Target:Vulcan High Command
  - Level: at least good

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - Star flag *"vulcan_homeworld"* is set
  - Remember this as target *"vulcan_system"*
- **Pick a random country:**
  - **Where:**
    - Is player-controlled
    - Is a normal country
  - **If the following is true:**
    - Is Tng Era: **no**
  - **Then do:**
    - Trigger event [STH_relics_flavour.2001](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) after 3650 days (random delay up to 72000 days)
  - **If the following is true:**
    - Is Tng Era: **yes**
  - **Then do:**
    - Trigger event [STH_relics_flavour.2001](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) after 3650 days (random delay up to 180 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (1)

Events this event fires:

- [Vulcan Archaeologist](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) (`STH_relics_flavour.2001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_relics_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relics_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2000.md) <- **this event**
- depth 1: [Vulcan Archaeologist](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2001.md) (`STH_relics_flavour.2001`)
- depth 2: [Stone of Gol](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2002.md) (`STH_relics_flavour.2002`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
