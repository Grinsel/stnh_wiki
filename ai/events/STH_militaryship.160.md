# SOS received from neighbouring system

- **Type:** Event
- **ID:** `STH_militaryship.160`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.160](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.160)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** SOS received from neighbouring system (text key `STH_militaryship.160.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starbase74` ([image](https://www.stnewhorizons.org/pictures/starbase74.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have picked up an urgent distress call from \[external_starbase_country.GetName\] one of their outposts has suffered a serious issue and is in dire need of emergency aid. They are requesting any vessels in the area to come urgently.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is not an Assimilator
- Is Infester: **no**
- Is a normal country

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Neighbor Country:**
  - **Where:**
    - Is at peace
    - **Not:** Has Closed Borders: Root.Owner
  - Remember this as target *"external_starbase_country"*
  - **Random Owned Starbase:**
    - Remember this as target *"external_starbase_1"*

## Options (3)

1. Send aid.
2. We cannot spare the ships.
3. Let them suffer.

## Option 1 of 3: Send aid.

Button text key: `STH_militaryship.160.a`

### Effects

- **Enable special project:**
  - Name: Delivering supplies to Starbase
  - Location: Event Target:External Starbase 1
  - Owner: Root

## Option 2 of 3: We cannot spare the ships.

Button text key: `STH_militaryship.160.b`

### Effects

- Gain Influence -10

## Option 3 of 3: Let them suffer.

Button text key: `STH_militaryship.160.c`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Authoritarian** ethic

### Effects

- Tiny Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.150`](https://www.stnewhorizons.org/ai/events/STH_militaryship.150.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [`STH_militaryship.150`](https://www.stnewhorizons.org/ai/events/STH_militaryship.150.md)
- depth 2: [SOS received from neighbouring system](https://www.stnewhorizons.org/ai/events/STH_militaryship.160.md) (`STH_militaryship.160`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
