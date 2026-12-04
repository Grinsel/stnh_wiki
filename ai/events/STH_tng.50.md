# The Enterprise-B

- **Type:** Event
- **ID:** `STH_tng.50`
- **Listed in:** [Events > STH_tng](https://www.stnewhorizons.org/ai/events/groups/sth-tng.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.50](https://www.stnewhorizons.org/events.html?namespace=STH_tng&selectedEvent=STH_tng.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tng` (faction: generic, category: misc, 23 events)
- **Title:** The Enterprise-B (text key `STH_tng.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_tng_scenario_mechanics.txt`

## Description

President \[Root.GetRulerName\], we have had word from our shipyards above Earth confirming that the USS Enterprise-B has successfully returned from it's last mission ahead of the her proposed refits.

We need confirmation from yourself on what direction we should the refit in.

You can build either

Science Focused Flagships: This version of the flagship is a weaponised science ship and allows Scientists or Heroic Scientists to survey and explore new systems.

Military Focused Flagships: This version of the flagship is military ship with increased performance modifiers and allows Admirals or Heroic Admirals to lead fleets into conflict to defend the Federation borders.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: OR Leader Class: Scientist OR Leader Class: Official
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 1000`
      - Leader flag *"demora_sulu"* is set
    - **Modifier:**
      - `factor = 1000`
      - Leader flag *"sulu"* is set
    - **Modifier:**
      - `factor = 1000`
      - Is Heroic Leader: **yes**
  - Remember this as target *"federation_leader"*

## Options (3)

1. Military Flagship.
2. Science Flagship.
3. Retire the Enterprise-B.

## Option 1 of 3: Military Flagship.

Button text key: `STH_tng.50.a`

### Effects

- ***Behind the scenes:***
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Sol Mars
    - Remember this globally as target *"utopia_planitia_planet"*
- Trigger event [STH_shipyards.132](https://www.stnewhorizons.org/ai/events/STH_shipyards.132.md) after 30 days
- Set country flag *"fed_exploration_cruiser_con_decom"*

### Triggers events

- [USS Enterprise NCC-1701-B Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.132.md) (`STH_shipyards.132`)

### Flags set

`fed_exploration_cruiser_con_decom`

## Option 2 of 3: Science Flagship.

Button text key: `STH_tng.50.b`

### Effects

- ***Behind the scenes:***
  - **Pick a random owned planet:**
    - **Where:**
      - **The planet:**
        - Has Carrier Flag: Sol Mars
    - Remember this globally as target *"utopia_planitia_planet"*
- Trigger event [STH_shipyards.131](https://www.stnewhorizons.org/ai/events/STH_shipyards.131.md) after 30 days
- Set country flag *"fed_exploration_cruiser_con_decom"*
- Set country flag *"flag_ship_owned"*

### Triggers events

- [USS Enterprise NCC-1701-B Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.131.md) (`STH_shipyards.131`)

### Flags set

`fed_exploration_cruiser_con_decom`, `flag_ship_owned`

## Option 3 of 3: Retire the Enterprise-B.

Button text key: `STH_tng.50.c`

### Effects

- Set country flag *"fed_exploration_cruiser_con_decom"*
- Set country flag *"fed_exploration_cruiser_exc_decom"*

### Flags set

`fed_exploration_cruiser_con_decom`, `fed_exploration_cruiser_exc_decom`

## Triggered By (1)

Events that fire this event:

- [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [USS Enterprise NCC-1701-B Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.131.md) (`STH_shipyards.131`) - from option 2
- [USS Enterprise NCC-1701-B Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.132.md) (`STH_shipyards.132`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Enterprise-B](https://www.stnewhorizons.org/ai/events/STH_tng.50.md) (`STH_tng.50`) <- **this event**

## Flags set by this event

`fed_exploration_cruiser_con_decom`, `fed_exploration_cruiser_exc_decom`, `flag_ship_owned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
