# The Tin Man Found

- **Type:** Event
- **ID:** `STH_gomtuu.1`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.1](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** The Tin Man Found (text key `STH_gomtuu.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

\[Root.GetRulerName\], our long range scans have picked up a rare galactic sighting! We believe we have found the last known location of the organism known by many as the Star Creature or 'Tin Man'.'

This could present a unique opportunity to study a wonder of the galaxy.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"gomtuu_arrived"*
- Set country flag *"sth_gomtuu_visit"*
- **Pick a random system:**
  - **Where:**
    - **None of the following:**
      - **Any System Planet:**
        - Is the capital world
    - **Any System Planet:**
      - **None of these:**
        - Is Star: **yes**
      - The owner exists
      - Is owned by The root scope
    - **Distance:**
      - Source: Root.Capital Scope.Solar System
      - Min Distance: at least 25
      - Max Distance: at most 75
  - Remember this globally as target *"gomtuuSystem"*
  - **Random System Planet:**
    - **Where:**
      - **None of these:**
        - The owner exists
        - Is Star: **yes**
    - Remember this globally as target *"GomtuuPlanet"*

## Options (2)

1. Exciting!
2. This is of no interest.

## Option 1 of 2: Exciting!

Button text key: `STH_gomtuu.1.a`

### Effects

- Trigger event [STH_gomtuu.2](https://www.stnewhorizons.org/ai/events/STH_gomtuu.2.md) after 60 days (random delay up to 30 days)

### Triggers events

- [Race to find the Tin Man](https://www.stnewhorizons.org/ai/events/STH_gomtuu.2.md) (`STH_gomtuu.2`)

## Option 2 of 2: This is of no interest.

Button text key: `STH_gomtuu.1.b`

### Effects

- Set country flag *"sth_gomtuu_complete"*
- Set country flag *"sth_gomtuu_reject"*

### Flags set

`sth_gomtuu_complete`, `sth_gomtuu_reject`

## Triggered By (1)

Events that fire this event:

- [`STH_gomtuu.1001`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1001.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Race to find the Tin Man](https://www.stnewhorizons.org/ai/events/STH_gomtuu.2.md) (`STH_gomtuu.2`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_gomtuu.1000`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gomtuu.1000`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1000.md)
- depth 1: [`STH_gomtuu.1001`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1001.md)
- depth 2: [The Tin Man Found](https://www.stnewhorizons.org/ai/events/STH_gomtuu.1.md) (`STH_gomtuu.1`) <- **this event**
- depth 3: [Race to find the Tin Man](https://www.stnewhorizons.org/ai/events/STH_gomtuu.2.md) (`STH_gomtuu.2`)

## Flags set by this event

`gomtuu_arrived`, `sth_gomtuu_complete`, `sth_gomtuu_reject`, `sth_gomtuu_visit`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
