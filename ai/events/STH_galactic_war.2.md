# Galactic Wars

- **Type:** Event
- **ID:** `STH_galactic_war.2`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.2](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Galactic Wars (text key `STH_galactic_war.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_mainMod1` ([image](https://www.stnewhorizons.org/pictures/mainMod1.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Dev Note: We have introduced a new feature to STNH called Canon Galactic Wars, by enabling this mode a number of events will spawn throughout your playthrough that can lead to one of the wars seen through Star Trek history.

Each situation has a set of triggers that will cause it to fire, so the state of your STNH galaxy will directly influence which wars you may see and the outcome of each war will have a knock-on to how your game progresses.

If you prefer a more random and natural playthough we recommend you do not active this game mode.

The mode can be switched on or off at any time via the Stellaris console by running event STH_galactic_war.2 or speak with Q via the contacts menu.

## Trigger Conditions

The event can only fire if:

- Is player-controlled

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"galactic_war_start_event"*
- Remove global flag *"galactic_war_NO"*
- Remove global flag *"galactic_war_YES"*

## Options (2)

1. Switch on Canon Wars Mode.
2. Switch off Canon Wars Mode.

## Option 1 of 2: Switch on Canon Wars Mode.

Button text key: `STH_galactic_war.2.a`

### Effects

- Set global flag *"galactic_war_YES"*
- ***Behind the scenes:***
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"united_earth"* is set
      - Is AI-controlled
    - **For any country where:**
      - Country flag *"andorian_empire"* is set
      - Is AI-controlled
    - **For any country where:**
      - Is a Vulcan story empire
      - Is AI-controlled
    - **For any country where:**
      - Country flag *"tellarian_technocracy"* is set
      - Is AI-controlled
  - **Then do:**
    - Set global flag *"sth_ufp_force_on"*
    - Remove global flag *"sth_ufp_force_off"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`galactic_war_YES`, `sth_ufp_force_on`

## Option 2 of 2: Switch off Canon Wars Mode.

Button text key: `STH_galactic_war.2.b`

### Effects

- Set global flag *"galactic_war_NO"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`galactic_war_NO`

## Triggered By (1)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 11 "Canon Wars Mode - OFF.", option 12 "Canon Wars Mode - ON."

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
- depth 10: [Galactic Wars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.2.md) (`STH_galactic_war.2`) <- **this event**

## Flags set by this event

`galactic_war_NO`, `galactic_war_start_event`, `galactic_war_YES`, `sth_ufp_force_on`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
