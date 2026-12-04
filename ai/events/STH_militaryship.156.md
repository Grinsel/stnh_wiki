# Station requesting additional supplies

- **Type:** Event
- **ID:** `STH_militaryship.156`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.156](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.156)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Station requesting additional supplies (text key `STH_militaryship.156.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starbase74` ([image](https://www.stnewhorizons.org/pictures/starbase74.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

One of our key Starbases has requested additional supplies to continue some vital work they are doing in the system, our military command have asked us to dispatch a ship to provide the resources to allow the work to continue.

## Trigger Conditions

The event can only fire if:

- Num Starbases: at least 1

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Where:**
    - Is Inside Border: ROOT.OWNER
    - starbase exists
    - **None of the following:**
      - **Any System Planet:**
        - Is a colony
  - **Starbase:**
    - Remember this as target *"starbase_outpost_target1"*
- Remember this as target *"militarymission_starbase_system"*

## Options (2)

1. Send the supplies.
2. Ignore the request.

## Option 1 of 2: Send the supplies.

Button text key: `STH_militaryship.156.a`

### Effects

- **Enable special project:**
  - Name: Delivering supplies to Starbase
  - Location: Event Target:Starbase Outpost Target1
  - Owner: Root
- Gain Alloys -50, Minerals -10

## Option 2 of 2: Ignore the request.

Button text key: `STH_militaryship.156.b`

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.149`](https://www.stnewhorizons.org/ai/events/STH_militaryship.149.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [`STH_militaryship.150`](https://www.stnewhorizons.org/ai/events/STH_militaryship.150.md)
- depth 2: [`STH_militaryship.149`](https://www.stnewhorizons.org/ai/events/STH_militaryship.149.md)
- depth 3: [Station requesting additional supplies](https://www.stnewhorizons.org/ai/events/STH_militaryship.156.md) (`STH_militaryship.156`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
