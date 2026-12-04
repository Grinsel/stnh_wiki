# An Extra Challenge

- **Type:** Event
- **ID:** `sth_start.100`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.100](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** An Extra Challenge (text key `sth_start.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `STH_start.txt`

## Description

Greetings Grand Admirals! We've noted that you are playing on the highest difficulty level, which suggests you enjoy a challenge. If you are interested in a further challenge that keeps the canonic major powers strong, then we invite you to try our Extra Challenge Mode

Dev Note: Please note you will lose no game content by opting into this mode and it can be disabled at any time by firing event id sth_start.100 from the console.

## Trigger Conditions

The event can only fire if:

- Is Difficulty: at least 5

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.100"*

## Options (2)

1. I would like the extra challenge.
2. No thank you.

## Option 1 of 2: I would like the extra challenge.

Button text key: `sth_start.100.a`

### Effects

- Set global flag *"sth_pulse.2_ON"*
- Remove global flag *"sth_pulse.2_OFF"*
- Set global flag *"stnh_challenge_mode_on"*
- Remove global flag *"stnh_challenge_mode_off"*
- **Pick a random country:**
  - **Where:**
    - Is player-controlled
  - **If the following is true:**
    - Is Tng Era: **no**
  - **Then do:**
    - Apply modifier **"Challenge Mode"**
  - **If the following is true:**
    - Is Tng Era: **yes**
  - **Then do:**
    - Apply modifier **"Challenge Mode"**
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
    - Is AI-controlled
  - Apply modifier **"Resistance is Futile"**
- **For every country:**
  - **Where:**
    - Is AI-controlled
    - Country flag *"major_faction"* is set
  - Apply modifier **"Challenge Mode"**
- **For every country:**
  - **Where:**
    - Is AI-controlled
    - Country flag *"significant_power"* is set
  - Apply modifier **"Challenge Mode"**
- *Log: "Challenge mode on"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_pulse.2_ON`, `stnh_challenge_mode_on`

## Option 2 of 2: No thank you.

Button text key: `sth_start.100.b`

### Effects

- Set global flag *"sth_pulse.2_OFF"*
- Remove global flag *"sth_pulse.2_ON"*
- Set global flag *"stnh_challenge_mode_off"*
- Remove global flag *"stnh_challenge_mode_on"*
- *Log: "Challenge mode off"*
- **Pick a random country:**
  - **Where:**
    - Is player-controlled
  - Remove modifier **"Challenge Mode"**
  - Remove modifier **"Challenge Mode"**
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
    - Is AI-controlled
  - Remove modifier **"Resistance is Futile"**
- **For every country:**
  - **Where:**
    - Is AI-controlled
    - Country flag *"major_faction"* is set
  - Remove modifier **"Challenge Mode"**
- **For every country:**
  - **Where:**
    - Is AI-controlled
    - Country flag *"significant_power"* is set
  - Remove modifier **"Challenge Mode"**
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_pulse.2_OFF`, `stnh_challenge_mode_off`

## Triggered By (1)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 3 "Challenge Mode - OFF.", option 4 "Challenge Mode - ON."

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
- depth 10: [An Extra Challenge](https://www.stnewhorizons.org/ai/events/sth_start.100.md) (`sth_start.100`) <- **this event**

## Flags set by this event

`sth_pulse.2_OFF`, `sth_pulse.2_ON`, `stnh_challenge_mode_off`, `stnh_challenge_mode_on`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
