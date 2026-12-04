# System targeted for hostile takeover

- **Type:** Event
- **ID:** `STH_war.99`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.99](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.99)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** System targeted for hostile takeover (text key `STH_war.99.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_satellite_in_orbit` ([image](https://www.stnewhorizons.org/pictures/satellite_in_orbit.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have received a tactical information from our long range scouts, our tacticians believe that a strategic invasion of these identified systems could give us additional resources that will be valuable in our ongoing war efforts.

## Trigger Conditions

The event can only fire if:

- Is at war

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Country flag *"sth_war_system_ongoing"* is set
- **Then do:**
  - Trigger event [STH_war.0](https://www.stnewhorizons.org/ai/events/STH_war.0.md) after 10 days

## Options (3)

1. OK
2. OK
3. We have enough targets for now.

## Option 1 of 3: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set

### Effects

- Trigger event [STH_war.100](https://www.stnewhorizons.org/ai/events/STH_war.100.md) after 3 days

### Triggers events

- [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.100.md) (`STH_war.100`)

## Option 2 of 3: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- **None of these:**
  - Country flag *"united_federation_of_planets"* is set
  - Country flag *"united_earth"* is set

### Effects

- Trigger event [STH_war.100](https://www.stnewhorizons.org/ai/events/STH_war.100.md) after 3 days

### Triggers events

- [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.100.md) (`STH_war.100`)

## Option 3 of 3: We have enough targets for now.

Button text key: `STH_war.99.a`

## Triggered By (1)

Events that fire this event:

- [`STH_war.1001`](https://www.stnewhorizons.org/ai/events/STH_war.1001.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md) - from the event's own effects (not a specific option)
- [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.100.md) (`STH_war.100`) - from option 1, option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.99.md) (`STH_war.99`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
