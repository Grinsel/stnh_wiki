# Borg Assimilation Cube

- **Type:** Event
- **ID:** `STH_borg_crisis.260`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.260](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.260)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** Borg Assimilation Cube (text key `STH_borg_crisis.260.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_borg_crisis.txt`

## Description

The massive cube has been destroyed and a potential life ending scenario averted for all the inhabited worlds in this sector of the galaxy.

While little remains of the cube itself, numerous bits of debris remain and may provide a clue to it's origins.

## Trigger Conditions

The event can only fire if:

- Sth Alphabeta Maps: **yes**
- The source exists
- **The source:**
  - Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"destroyed_borg_cube"*
- Remember this as target *"destroyed_borg_cube"*
- **For every country:**
  - **Where:**
    - **For any owned planet where:**
      - **Distance:**
        - Source: Event Target:Borg Assimilation Cube
        - Max Distance: at most 100
    - **Not:** Is the same as The root scope
  - Trigger event [STH_borg_crisis.261](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.261.md)

## Options (1)

1. Excellent!

## Option 1 of 1: Excellent!

Button text key: `STH_borg_crisis.260.a`

### Effects

- Gain Minerals +5000, Energy Credits +5000
- **Add Stored Research:**
  - Type: Engineering
  - `amount = 2000`
- ***Behind the scenes:***

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Borg Cube Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.261.md) (`STH_borg_crisis.261`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Borg Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.260.md) (`STH_borg_crisis.260`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Borg Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.260.md) (`STH_borg_crisis.260`) <- **this event**
- depth 1: [Borg Cube Destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.261.md) (`STH_borg_crisis.261`)

## Flags set by this event

`destroyed_borg_cube`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
