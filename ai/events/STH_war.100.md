# System targeted for hostile takeover

- **Type:** Event
- **ID:** `STH_war.100`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.100](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** System targeted for hostile takeover (text key `STH_war.100.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have determined three systems that we should target for capture, doing so will provide valuable resources in the war effort. This systems have been named as the \[sth_war_target1.GetName\] system, we should prepare a fleet immediately.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_war_system_ongoing"* (100 days)
- **Pick a random country:**
  - **Where:**
    - Is at war with The root scope
  - Set country flag *"sth_war_system_country"* (60 days)
  - Remember this as target *"sth_war_system_country"*
  - **Pick a random system:**
    - **Where:**
      - Is owned by Target "sth war system country"
    - Set star flag *"sth_war_target1"*
    - Remember this as target *"sth_war_target1"*

## Options (1)

1. Prepare for battle.

## Option 1 of 1: Prepare for battle.

Button text key: `STH_war.100.a`

### Effects

- ***Behind the scenes:***
  - **Begin event chain:**
    - Event Chain: War System Invasion Chain
    - **Target:** THIS
- **Create a point of interest:**
  - Id: Sth War System 1
  - Name: Strategic System Target
  - Desc: Our military leaders have made this system a strategic target.
  - Event Chain: War System Invasion Chain
  - Location: Event Target:Sth War Target1

## Triggered By (1)

Events that fire this event:

- [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.99.md) (`STH_war.99`) - via option 1 "OK", option 2 "OK"

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.99.md) (`STH_war.99`)
- depth 3: [System targeted for hostile takeover](https://www.stnewhorizons.org/ai/events/STH_war.100.md) (`STH_war.100`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `war_system_invasion_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_spaceBattle3`
- **Source file:** `STH_generic_event_chains.txt`
- **Other events referring to it (6):** [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.102.md) (`STH_war.102`), [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.103.md) (`STH_war.103`), [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.104.md) (`STH_war.104`), [System Successfully Captured](https://www.stnewhorizons.org/ai/events/STH_war.105.md) (`STH_war.105`), [System Successfully Invaded](https://www.stnewhorizons.org/ai/events/STH_war.106.md) (`STH_war.106`), [`STH_war.998`](https://www.stnewhorizons.org/ai/events/STH_war.998.md)

## Flags set by this event

`sth_war_system_country`, `sth_war_system_ongoing`, `sth_war_target1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
