# Pop Ethics & Faction Options

- **Type:** Event
- **ID:** `sth_start.1200`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1200](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** Pop Ethics & Faction Options (text key `sth_start.1200.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_start.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Disabling Pop Factions and Ethics has been shown to provide a boost to game performance, but at the cost of pops having ethics other than their countries and forming factions.

Currently, this mode is set to:

Ethics & Factions OFF for all.

## Description variant 2 of 3

Disabling Pop Factions and Ethics has been shown to provide a boost to game performance, but at the cost of pops having ethics other than their countries and forming factions.

Currently, this mode is set to:

Ethics & Factions ON for human players.

## Description variant 3 of 3

Disabling Pop Factions and Ethics has been shown to provide a boost to game performance, but at the cost of pops having ethics other than their countries and forming factions.

Currently, this mode is set to:

Ethics & Factions ON.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is AI-controlled
  - Set country flag *"q_start_dummy"*
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:HumanSpecies
    - Name: Q
    - Gender: Male
    - +55 Set Age
    - +1 Skill
    - **Traits:**
      - Trait: Intellectual
    - **Effect:**
      - Change Leader Portrait: CharQ
      - Set leader flag *"fixPortrait"*
      - Set leader flag *"the_q"*
  - **The newly created leader:**
    - Remember this as target *"the_q"*

## Options (5)

1. Switch off Ethics & Factions.
2. Switch off for the AI.
3. Play Vanilla Style.
4. Back
5. Close

## Option 1 of 5: Switch off Ethics & Factions.

Button text key: `sth_start.1200.a`

### Effects

- Set global flag *"sth_global_ethics_off"*
- Remove global flag *"sth_global_ethics_ai_off"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_global_ethics_off`

## Option 2 of 5: Switch off for the AI.

Button text key: `sth_start.1200.b`

### Effects

- Set global flag *"sth_global_ethics_ai_off"*
- Remove global flag *"sth_global_ethics_off"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

### Flags set

`sth_global_ethics_ai_off`

## Option 3 of 5: Play Vanilla Style.

Button text key: `sth_start.1200.c`

### Effects

- Remove global flag *"sth_global_ethics_off"*
- Remove global flag *"sth_global_ethics_ai_off"*
- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 4 of 5: Back

Button text key: `BACK`

### Effects

- Trigger event [sth_start.1001](https://www.stnewhorizons.org/ai/events/sth_start.1001.md)

### Triggers events

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)

## Option 5 of 5: Close

Button text key: `CLOSE`

## After Effects

Executed after the player has picked an option (whichever it is):

- **Pick a random country:**
  - **Where:**
    - Country flag *"q_start_dummy"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"the_q"* is set
    - **Kill leader:**
      - Show Notification: **no**
  - Remove country flag *"q_start_dummy"*

## Triggered By (1)

Events that fire this event:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - via option 31 "Manage STNH Ethics and Pop Factions."

## Triggers (1)

Events this event fires:

- [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`) - from option 1, option 2, option 3, option 4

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
- depth 10: [Pop Ethics & Faction Options](https://www.stnewhorizons.org/ai/events/sth_start.1200.md) (`sth_start.1200`) <- **this event**

## Flags set by this event

`fixPortrait`, `q_start_dummy`, `sth_global_ethics_ai_off`, `sth_global_ethics_off`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
