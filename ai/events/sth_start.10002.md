# sth_start.10002

- **Type:** Event
- **ID:** `sth_start.10002`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10002](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.10002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.10001"*
- **If the following is true:**
  - **Any one of:**
    - Galaxy Size: Spherical Galaxy 500+ Star Systems 30+ Empires Random Galaxy A compact circle-shaped galaxy, with randomly positioned stars systems. Suitable for small multiplayer games. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: Elliptical Galaxy 900+ Star Systems 30+ Empires Random Galaxy An elliptical-shaped galaxy, with randomly positioned stars systems. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: 2 Arm Spiral Galaxy 1100+ Star Systems 89+ Empires Random Galaxy A large spiral galaxy with 2 spiral arms and randomly positioned stars systems. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: 4 Arm Spiral Galaxy 1900+ Star Systems 89+ Empires Random Galaxy A huge spiral galaxy with 4 spiral arms and randomly positioned stars systems. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: Ring Galaxy 700+ Star Systems 30+ Empires Random Galaxy A ring-shaped galaxy, with randomly positioned stars systems. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: Huge Ring Galaxy 2000+ Star Systems 89+ Empires Random Galaxy A huge ring-shaped galaxy, with randomly positioned stars systems. Suitable for large multiplayer games. All empires (except the Borg) start with a single planet, randomly positioned each game.
- **Then do:**
  - Set country flag *"playing_random"*
  - ***Behind the scenes:***
    - **For every country:**
      - Trigger event [sth_start.11](https://www.stnewhorizons.org/ai/events/sth_start.11.md) after 1 days
      - Trigger event [sth_start.19](https://www.stnewhorizons.org/ai/events/sth_start.19.md) after 1 days
      - Trigger event [STH_fix.139](https://www.stnewhorizons.org/ai/events/STH_fix.139.md) after 1 days
- **If the following is true:**
  - Sth Mirror Maps: **yes**
  - Has Tng Era Mirror Scenario: **no**
- **Then do:**
  - Set country flag *"playing_random"*
  - ***Behind the scenes:***
    - **For every country:**
      - Trigger event [sth_start.11](https://www.stnewhorizons.org/ai/events/sth_start.11.md) after 1 days
      - Trigger event [sth_start.19](https://www.stnewhorizons.org/ai/events/sth_start.19.md) after 1 days
      - Trigger event [STH_fix.139](https://www.stnewhorizons.org/ai/events/STH_fix.139.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [`STH_fix.139`](https://www.stnewhorizons.org/ai/events/STH_fix.139.md) - from the event's own effects (not a specific option)
- [`sth_start.11`](https://www.stnewhorizons.org/ai/events/sth_start.11.md) - from the event's own effects (not a specific option)
- [`sth_start.19`](https://www.stnewhorizons.org/ai/events/sth_start.19.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`)
- depth 1: [`sth_start.10002`](https://www.stnewhorizons.org/ai/events/sth_start.10002.md) <- **this event**
- depth 2: [`STH_fix.139`](https://www.stnewhorizons.org/ai/events/STH_fix.139.md)
- depth 2: [`sth_start.11`](https://www.stnewhorizons.org/ai/events/sth_start.11.md)
- depth 2: [`sth_start.19`](https://www.stnewhorizons.org/ai/events/sth_start.19.md)

## Flags set by this event

`playing_random`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
