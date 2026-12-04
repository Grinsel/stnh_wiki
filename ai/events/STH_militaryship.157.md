# Station SOS call

- **Type:** Event
- **ID:** `STH_militaryship.157`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.157](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.157)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Station SOS call (text key `STH_militaryship.157.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starbase74` ([image](https://www.stnewhorizons.org/pictures/starbase74.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

We are getting reports that one of our Starbases is in distress, they have suffered a reactor breach in their main power plant, this has caused a complete loss of power in the station - including life support. The station commander reports that unless they can get the situation under control the damaged reactor may go critical and explode resulting in widespread damage to the station and our interests in the system.

## Trigger Conditions

The event can only fire if:

- Num Starbases: at least 3

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Where:**
    - Is Inside Border: ROOT
    - starbase exists
    - **None of the following:**
      - **Any System Planet:**
        - Is a colony
    - **Not:** Is the same as The root scope -> Capital Star
  - **Starbase:**
    - Remember this as target *"starbase_outpost_target1"*
- Remember this as target *"militarymission_starbase_system"*

## Options (2)

1. Dispatch a ship.
2. Ignore the request.

## Option 1 of 2: Dispatch a ship.

Button text key: `STH_militaryship.157.a`

### Effects

- **Enable special project:**
  - Name: Distress call from Starbase
  - Location: Event Target:Starbase Outpost Target1
  - Owner: Root

## Option 2 of 2: Ignore the request.

Button text key: `STH_militaryship.157.b`

### Effects

- Medium Fixed Influence Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.149`](https://www.stnewhorizons.org/ai/events/STH_militaryship.149.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [`STH_militaryship.150`](https://www.stnewhorizons.org/ai/events/STH_militaryship.150.md)
- depth 2: [`STH_militaryship.149`](https://www.stnewhorizons.org/ai/events/STH_militaryship.149.md)
- depth 3: [Station SOS call](https://www.stnewhorizons.org/ai/events/STH_militaryship.157.md) (`STH_militaryship.157`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
