# The United Federation of Planets

- **Type:** Event
- **ID:** `sth_start.102`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.102](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** The United Federation of Planets (text key `sth_start.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationFlag` ([image](https://www.stnewhorizons.org/pictures/federationFlag.webp))
- **Source file:** `STH_start.txt`

## Description

For players who enjoy a more canon version of the STNH game, which includes the United Federation of Planets with all four member worlds having formed the Federation in the early 2160s then this mode can be switched on.

As long as each of the four member worlds are played by the AI and they all exist by the time the Babel conference is due to take place then this mode will assist in the formation of the Federation. If any of the Founding member states are played by the player then the game will continue without interfering.

This mode is entirely optional and if left off the formation of the Federation will progress, or not, without force.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.102 Fired"*

## Options (2)

1. Ensure the formation of the UFP.
2. No thank you.

## Option 1 of 2: Ensure the formation of the UFP.

Button text key: `sth_start.102.a`

### Effects

- Set global flag *"sth_ufp_force_on"*
- Remove global flag *"sth_ufp_force_off"*
- *Log: "UFP mode on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_earth"* is set
      - **Not:** Country flag *"babel_conference_occurred"* is set
    - **If the following is true:**
      - Is AI-controlled
    - **Then do:**
      - Trigger event [STH_babel.11](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) after 5400 days
    - **If the following is true:**
      - Global flag *"STH_canon_mode_on"* is set
    - **Then do:**
      - Trigger event [STH_vulcan_story.1](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1.md) after 400 days (random delay up to 30 days)
    - **If the following is true:**
      - Is player-controlled
    - **Then do:**
      - Trigger event [STH_babel.1](https://www.stnewhorizons.org/ai/events/STH_babel.1.md) after 5400 days

### Triggers events

- [`STH_babel.1`](https://www.stnewhorizons.org/ai/events/STH_babel.1.md)
- [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- [Listening Post on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1.md) (`STH_vulcan_story.1`)

### Flags set

`sth_ufp_force_on`

## Option 2 of 2: No thank you.

Button text key: `sth_start.102.b`

### Effects

- Set global flag *"sth_ufp_force_off"*
- Remove global flag *"sth_ufp_force_on"*
- *Log: "UFP mode off"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_ufp_force_off`

## Triggered By (2)

Events that fire this event:

- [`sth_start.101`](https://www.stnewhorizons.org/ai/events/sth_start.101.md) - via its own effects (not a specific option)
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 19 "AI UFP Formation Mode - OFF.", option 20 "AI UFP Formation Mode - ON."

## Triggers (4)

Events this event fires:

- [`STH_babel.1`](https://www.stnewhorizons.org/ai/events/STH_babel.1.md) - from option 1
- [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`) - from option 1
- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - from option 1, option 2
- [Listening Post on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.1.md) (`STH_vulcan_story.1`) - from option 1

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
- depth 10: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/sth_start.102.md) (`sth_start.102`) <- **this event**

## Flags set by this event

`sth_ufp_force_off`, `sth_ufp_force_on`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
