# STH_war.0

- **Type:** Event
- **ID:** `STH_war.0`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.0](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_war_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: at least 15
- Is player-controlled
- Is at war
- Is a normal country
- Is Borg Empire: **no**
- **For any country where:**
  - Is at war with The root scope -> The owner
  - Controlled Systems: more than 3
- **Not:** Global flag *"is_running_a_war_event"* is set
- Is Multiplayer: **no**
- **FROM:**
  - **None of these:**
    - Country flag *"the_borg_collective"* is set
    - Country flag *"undine_vanguard"* is set
    - Country flag *"klingon_cardassian_alliance"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"is_running_a_war_event"* (500 days)
- **Randomly choose one of:**
  - **25:**
    - *Log: "STH_war.1 - triggered"*
    - Trigger event [STH_war.1](https://www.stnewhorizons.org/ai/events/STH_war.1.md) after 20 days
  - **25:**
    - *Log: "STH_war.10 - triggered"*
    - Trigger event [STH_war.10](https://www.stnewhorizons.org/ai/events/STH_war.10.md) after 30 days
  - **25:**
    - *Log: "STH_war.40 - triggered"*
    - Trigger event [STH_war.40](https://www.stnewhorizons.org/ai/events/STH_war.40.md) after 30 days
  - **20:**
    - *Log: "STH_war.1001 - triggered"*
    - Trigger event [STH_war.1001](https://www.stnewhorizons.org/ai/events/STH_war.1001.md) after 60 days

## Triggered By (2)

Events that fire this event:

- [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.99.md) (`STH_war.99`) - via its own effects (not a specific option)
- [`STH_war.1001`](https://www.stnewhorizons.org/ai/events/STH_war.1001.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`) - from the event's own effects (not a specific option)
- [Incoming Distress Call](https://www.stnewhorizons.org/ai/events/STH_war.10.md) (`STH_war.10`) - from the event's own effects (not a specific option)
- [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.40.md) (`STH_war.40`) - from the event's own effects (not a specific option)
- [`STH_war.1001`](https://www.stnewhorizons.org/ai/events/STH_war.1001.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md) <- **this event**

## Flags set by this event

`is_running_a_war_event`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
