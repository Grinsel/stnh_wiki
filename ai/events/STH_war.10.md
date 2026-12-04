# Incoming Distress Call

- **Type:** Event
- **ID:** `STH_war.10`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.10](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Incoming Distress Call (text key `STH_war.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we are receiving a distress call from one of our long range transport ships which we believed lost at the start of the war. Our intelligence operatives are verifying the legality of the transmission.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is at war
- **None of these:**
  - Country flag *"sth_war_crashed_ship_ongoing"* is set
  - Country flag *"sth_war_crashed_ship_completed"* is set
  - Country flag *"sth_war_crashed_starship_reject"* is set

## Options (2)

1. Send the Flagship.
2. Send a Doctor.

## Option 1 of 2: Send the Flagship.

Button text key: `STH_war.10.a`

### Shows if

The option is only shown if:

- The leader exists
- **The leader:**
  - Is Heroic Leader: **yes**

### Effects

- Trigger event [STH_war.21](https://www.stnewhorizons.org/ai/events/STH_war.21.md) after 2 days

### Triggers events

- [War Mission: Missing Ship Found](https://www.stnewhorizons.org/ai/events/STH_war.21.md) (`STH_war.21`)

## Option 2 of 2: Send a Doctor.

Button text key: `STH_war.10.b`

### Effects

- Trigger event [STH_war.11](https://www.stnewhorizons.org/ai/events/STH_war.11.md) after 2 days

### Triggers events

- [Missing Ship Found](https://www.stnewhorizons.org/ai/events/STH_war.11.md) (`STH_war.11`)

## Triggered By (1)

Events that fire this event:

- [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Missing Ship Found](https://www.stnewhorizons.org/ai/events/STH_war.11.md) (`STH_war.11`) - from option 2
- [War Mission: Missing Ship Found](https://www.stnewhorizons.org/ai/events/STH_war.21.md) (`STH_war.21`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [Incoming Distress Call](https://www.stnewhorizons.org/ai/events/STH_war.10.md) (`STH_war.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
