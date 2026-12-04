# Shattered Mirror

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.39`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.39](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.39)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Shattered Mirror (text key `STH_MirrorUniverse_tng_event.39.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_defiantAttack` ([image](https://www.stnewhorizons.org/pictures/defiantAttack.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

As \[terran_crossover_incursion_leader.GetName\] approaches the facility, a sprawling orbital complex over the planet Mars. The prime Universe contact provides several security codes that bypass the station security leading us through to a terminal overlooking a drydock.

In that drydock hangs a small, but powerful looking ship, the file we download is stamped with a logo, with the phrase 'Assimilate this' branded across it.

**Condition** (this text is used if):

- Country flag *"terran_crossover_defiant"* is set

## Description variant 2 of 3

As \[terran_crossover_incursion_leader.GetName\] approaches the facility, a sprawling orbital complex over the planet Mars. The prime Universe contact provides several security codes that bypass the station security leading us through to a terminal overlooking a drydock.

The ship inside appears to be a slick black stealth vessel, bristling with weapons, a perfect addition to our fleet.

**Condition** (this text is used if):

- Country flag *"terran_crossover_deimos"* is set

## Description variant 3 of 3

As \[terran_crossover_incursion_leader.GetName\] approaches the facility, a sprawling orbital complex in a system named Antares. The prime Universe contact provides several security codes that bypass the station security leading us through to a terminal for downloading the schematics.

The document contains the build instructions for a new class of ship and several mentions of the integration of the 'Rutherford' code.

**Condition** (this text is used if):

- Country flag *"terran_crossover_texas"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Is Star: **yes**
  - Remember this globally as target *"terran_crossover_location"*
  - **The planet:**
    - Set Carrier Flag: Terran Crossover Location

## Options (1)

1. Obtain the schematics.

## Option 1 of 1: Obtain the schematics.

Button text key: `STH_MirrorUniverse_tng_event.39.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_MirrorUniverse_tng_event.40](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.40.md) after 1 days
    - **30:**
      - Trigger event [STH_MirrorUniverse_tng_event.41](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.41.md) after 1 days
    - **20:**
      - Trigger event [STH_MirrorUniverse_tng_event.42](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.42.md) after 1 days

### Triggers events

- [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.40.md) (`STH_MirrorUniverse_tng_event.40`)
- [Ships follow us through the portal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.41.md) (`STH_MirrorUniverse_tng_event.41`)
- [Ambush](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.42.md) (`STH_MirrorUniverse_tng_event.42`)

## Triggered By (1)

Events that fire this event:

- [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.40.md) (`STH_MirrorUniverse_tng_event.40`) - from option 1
- [Ships follow us through the portal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.41.md) (`STH_MirrorUniverse_tng_event.41`) - from option 1
- [Ambush](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.42.md) (`STH_MirrorUniverse_tng_event.42`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_MirrorUniverse_tng_event.36`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.36.md)
- depth 1: [Shattered Mirror](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.39.md) (`STH_MirrorUniverse_tng_event.39`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
