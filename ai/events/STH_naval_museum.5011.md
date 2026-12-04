# Museum Fleet

- **Type:** Event
- **ID:** `STH_naval_museum.5011`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5011](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** Museum Fleet (text key `STH_naval_museum.5011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `this`
- **Picture:** `sth_GFX_evt_starfleet_museum` ([image](https://www.stnewhorizons.org/pictures/starfleet_museum.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Now that a fleet has been selected to be converted into a museum fleet, we must decide which of our colonies should accept this honour.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
    - **Not:** Has active modifier **Museum Ship in Orbit**
  - Remember this as target *"starfleet_museum_planet_1"*
- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
    - **None of these:**
      - Has active modifier **Museum Ship in Orbit**
      - Target "starfleet museum planet 1" exists AND Is the same as Target "starfleet museum planet 1"
  - Remember this as target *"starfleet_museum_planet_2"*
- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
    - **None of these:**
      - Has active modifier **Museum Ship in Orbit**
      - Target "starfleet museum planet 1" exists AND Is the same as Target "starfleet museum planet 1"
      - Target "starfleet museum planet 2" exists AND Is the same as Target "starfleet museum planet 2"
  - Remember this as target *"starfleet_museum_planet_3"*
- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
    - **None of these:**
      - Has active modifier **Museum Ship in Orbit**
      - Target "starfleet museum planet 1" exists AND Is the same as Target "starfleet museum planet 1"
      - Target "starfleet museum planet 2" exists AND Is the same as Target "starfleet museum planet 2"
      - Target "starfleet museum planet 3" exists AND Is the same as Target "starfleet museum planet 3"
  - Remember this as target *"starfleet_museum_planet_4"*

## Options (6)

1. \[starfleet_museum_planet_1.GetName\].
2. \[starfleet_museum_planet_2.GetName\].
3. \[starfleet_museum_planet_3.GetName\].
4. \[starfleet_museum_planet_4.GetName\].
5. Back.
6. Revise list.

## Option 1 of 6: \[starfleet_museum_planet_1.GetName\].

Button text key: `STH_naval_museum.5011.a`

### Shows if

The option is only shown if:

- Target "starfleet museum planet 1" exists

### Effects

- Gain Unity -300
- **Target "starfleet museum planet 1":**
  - Set Carrier Flag: Fleet Museum Convert Planet
  - **Carrier Event:**
    - Id: STH Naval Museum.5012
    - `days = 60`

## Option 2 of 6: \[starfleet_museum_planet_2.GetName\].

Button text key: `STH_naval_museum.5011.b`

### Shows if

The option is only shown if:

- Target "starfleet museum planet 2" exists

### Effects

- Gain Unity -300
- **Target "starfleet museum planet 2":**
  - Set Carrier Flag: Fleet Museum Convert Planet
  - **Carrier Event:**
    - Id: STH Naval Museum.5012
    - `days = 60`

## Option 3 of 6: \[starfleet_museum_planet_3.GetName\].

Button text key: `STH_naval_museum.5011.c`

### Shows if

The option is only shown if:

- Target "starfleet museum planet 3" exists

### Effects

- Gain Unity -300
- **Target "starfleet museum planet 3":**
  - Set Carrier Flag: Fleet Museum Convert Planet
  - **Carrier Event:**
    - Id: STH Naval Museum.5012
    - `days = 60`

## Option 4 of 6: \[starfleet_museum_planet_4.GetName\].

Button text key: `STH_naval_museum.5011.d`

### Shows if

The option is only shown if:

- Target "starfleet museum planet 4" exists

### Effects

- Gain Unity -300
- **Target "starfleet museum planet 4":**
  - Set Carrier Flag: Fleet Museum Convert Planet
  - **Carrier Event:**
    - Id: STH Naval Museum.5012
    - `days = 60`

## Option 5 of 6: Back.

Button text key: `STH_naval_museum.1001.y`

### Effects

- Custom Gui: Enclave Curator Option
- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.1000](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md)
  - Remove country flag *"naval_museum_diplomacy_engaged"*
  - Remove country flag *"fleet_convert_cooldown"*

### Triggers events

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)

## Option 6 of 6: Revise list.

Button text key: `STH_borg_story.200.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_naval_museum.5011](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md)

### Triggers events

- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) (`STH_naval_museum.5011`)

## Triggered By (2)

Events that fire this event:

- [Convert to a Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5010.md) (`STH_naval_museum.5010`) - via option 1 "Convert \[starfleet_convert_fleet_potential_1.GetName\].", option 2 "Convert \[starfleet_convert_fleet_potential_2.GetName\].", option 3 "Convert \[starfleet_convert_fleet_potential_3.GetName\].", option 4 "Convert \[starfleet_convert_fleet_potential_4.GetName\]."
- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) (`STH_naval_museum.5011`) - via option 6 "Revise list."

## Triggers (2)

Events this event fires:

- [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`) - from option 5
- [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) (`STH_naval_museum.5011`) - from option 6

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
- depth 9: [Naval Museum](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1000.md) (`STH_naval_museum.1000`)
- depth 10: [Museum Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5011.md) (`STH_naval_museum.5011`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
