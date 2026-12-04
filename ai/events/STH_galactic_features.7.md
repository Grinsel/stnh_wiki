# Doomsday Averted

- **Type:** Event
- **ID:** `STH_galactic_features.7`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.7](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Doomsday Averted (text key `STH_galactic_features.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_doomsday_4` ([image](https://www.stnewhorizons.org/pictures/doomsday4.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The alien weapon has been destroyed and a potential doomsday scenario averted for all the inhabited worlds in this sector of the galaxy.

While little remains of the weapon itself, a number of processed bundles of the various planets it had consumed have survived the battle.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Country flag *"doomsday_country"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"destroyed_doomsday"*
- Set global flag *"destroyed_doomsday"*
- Remember this as target *"destroyed_doomsday_country"*
- **For every country:**
  - **Where:**
    - **For any owned planet where:**
      - **Distance:**
        - Source: Event Target:DoomsdayMachinePlanet
        - Max Distance: at most 100
    - **Not:** Is the same as The root scope
  - Trigger event [STH_galactic_features.8](https://www.stnewhorizons.org/ai/events/STH_galactic_features.8.md)

## Options (1)

1. Excellent!

## Option 1 of 1: Excellent!

Button text key: `STH_galactic_features.7.a`

### Effects

- Gain Minerals +5000, Energy Credits +5000, Engineering Research +2000
- Add Relic: Doomsday Machine Fragment

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.8.md) (`STH_galactic_features.8`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Doomsday Averted](https://www.stnewhorizons.org/ai/events/STH_galactic_features.7.md) (`STH_galactic_features.7`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Doomsday Averted](https://www.stnewhorizons.org/ai/events/STH_galactic_features.7.md) (`STH_galactic_features.7`) <- **this event**
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.8.md) (`STH_galactic_features.8`)

## Flags set by this event

`destroyed_doomsday`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
