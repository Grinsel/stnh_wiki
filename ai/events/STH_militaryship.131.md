# Station in Danger

- **Type:** Event
- **ID:** `STH_militaryship.131`
- **Listed in:** [Events > STH_militaryship](https://www.stnewhorizons.org/ai/events/groups/sth-militaryship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.131](https://www.stnewhorizons.org/events.html?namespace=STH_militaryship&selectedEvent=STH_militaryship.131)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_militaryship` (faction: generic, category: misc, 92 events)
- **Title:** Station in Danger (text key `STH_militaryship.131.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `STH_military_ship_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have received a distress call from one of our research outposts which has been working on breakthrough technologies. It appears there has been a reactor accident and the station is in danger of exploding, destroying the research and the crew of 200. We must send a ship to investigate and stabilize the situation and save the research.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship size is **Research Station**
  - Remember this as target *"research_target_1"*

## Options (5)

1. Send a ship.
2. Send in a Heroic Leader.
3. Send in one of our best engineers.
4. Send the Tal Shiar.
5. Abandon the Research Station.

## Option 1 of 5: Send a ship.

Button text key: `STH_militaryship.131.a`

### Effects

- Massive Fixed Influence Reward: **yes**
- **Enable special project:**
  - Name: Research station distress call
  - Location: Event Target:Research Target 1
  - Owner: Root

## Option 2 of 5: Send in a Heroic Leader.

Button text key: `STH_militaryship.131.b`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Is Heroic Leader: OR Has trait **Hero**

### Effects

- Massive Fixed Influence Reward: **yes**
- **Enable special project:**
  - Name: Research station distress call
  - Location: Event Target:Research Target 1
  - Owner: Root
- **Enable special project:**
  - Name: Research station distress call
  - Location: Event Target:Research Target 1
  - Owner: Root

## Option 3 of 5: Send in one of our best engineers.

Button text key: `STH_militaryship.131.c`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Has trait **Heroic Engineer**

### Effects

- Massive Fixed Influence Reward: **yes**
- **Enable special project:**
  - Name: Research station distress call
  - Location: Event Target:Research Target 1
  - Owner: Root

## Option 4 of 5: Send the Tal Shiar.

Button text key: `STH_militaryship.131.d`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Has trait **Tal Shiar Operative**

### Effects

- Massive Fixed Influence Reward: **yes**
- **Enable special project:**
  - Name: Research station distress call
  - Location: Event Target:Research Target 1
  - Owner: Root

## Option 5 of 5: Abandon the Research Station.

Button text key: `STH_militaryship.131.e`

### Effects

- Medium Fixed Influence Cost: **yes**
- **Randomly choose one of:**
  - **50:**
    - Trigger event [STH_militaryship.132](https://www.stnewhorizons.org/ai/events/STH_militaryship.132.md) after 4 days
  - **50:**
    - Trigger event [STH_militaryship.133](https://www.stnewhorizons.org/ai/events/STH_militaryship.133.md) after 4 days

### Triggers events

- [Station Abandoned](https://www.stnewhorizons.org/ai/events/STH_militaryship.132.md) (`STH_militaryship.132`)
- [Station Destroyed](https://www.stnewhorizons.org/ai/events/STH_militaryship.133.md) (`STH_militaryship.133`)

## Triggered By (1)

Events that fire this event:

- [`STH_militaryship.130`](https://www.stnewhorizons.org/ai/events/STH_militaryship.130.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Station Abandoned](https://www.stnewhorizons.org/ai/events/STH_militaryship.132.md) (`STH_militaryship.132`) - from option 5
- [Station Destroyed](https://www.stnewhorizons.org/ai/events/STH_militaryship.133.md) (`STH_militaryship.133`) - from option 5

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_militaryship.100`](https://www.stnewhorizons.org/ai/events/STH_militaryship.100.md)
- depth 1: [`STH_militaryship.130`](https://www.stnewhorizons.org/ai/events/STH_militaryship.130.md)
- depth 2: [Station in Danger](https://www.stnewhorizons.org/ai/events/STH_militaryship.131.md) (`STH_militaryship.131`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
