# The Great Technology Race (beta)

- **Type:** Event
- **ID:** `sth_start.110`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.110](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** The Great Technology Race (beta) (text key `sth_start.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `STH_start.txt`

## Description

We recognise that many of our players enjoy to emulate a canon version of the Star Trek universe and to have their technologies become available at the 'right' time. For those fans who want this type of experience we have a game modifier that artifically slows progress to match the era. Should you wish to remove the modifier (non-ironman games only) then run event sth_start.110 to bring this screen back up.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.110"*

## Options (2)

1. I would like the extra challenge.
2. No thank you.

## Option 1 of 2: I would like the extra challenge.

Button text key: `sth_start.100.a`

### Effects

- Set global flag *"sth_tech_slowdown_on"*
- Remove global flag *"sth_tech_slowdown_off"*
- **Every Playable Country:**
  - **Where:**
    - Is a normal country
  - Apply modifier **"STNH Game Modifier"**
- *Log: "Tech Slowdown mode on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_tech_slowdown_on`

## Option 2 of 2: No thank you.

Button text key: `sth_start.100.b`

### Effects

- Set global flag *"sth_tech_slowdown_off"*
- Remove global flag *"sth_tech_slowdown_on"*
- *Log: "Tech Slowdown mode off"*
- **Every Playable Country:**
  - **Where:**
    - Is a normal country
  - Remove modifier **"STNH Game Modifier"**
  - Remove modifier **"STNH Game Modifier"**
  - Remove modifier **"STNH Game Modifier"**
  - Remove modifier **"STNH Game Modifier"**
  - Remove modifier **"STNH Game Modifier"**
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_tech_slowdown_off`

## Triggered By (1)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 5 "Tech Slow down Mode - OFF.", option 6 "Tech Slow down Mode - ON."

## Triggers (1)

Events this event fires:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - from option 1, option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [The Great Technology Race (beta)](https://www.stnewhorizons.org/ai/events/sth_start.110.md) (`sth_start.110`) <- **this event**

## Flags set by this event

`sth_tech_slowdown_off`, `sth_tech_slowdown_on`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
