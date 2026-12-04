# Inbound Transmission from Enemy station

- **Type:** Event
- **ID:** `STH_war.41`
- **Listed in:** [Events > STH_war](https://www.stnewhorizons.org/ai/events/groups/sth-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.41](https://www.stnewhorizons.org/events.html?namespace=STH_war&selectedEvent=STH_war.41)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_war` (faction: generic, category: war, 79 events)
- **Title:** Inbound Transmission from Enemy station (text key `STH_war.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBattle2` ([image](https://www.stnewhorizons.org/pictures/spaceBattle2.webp))
- **Source file:** `STH_war_events.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have received a coded transmission from within enemy space. One of their top scientists claim they want to defect to us, they claim to have top military information, but they will only give it to us once we have extracted them.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_war_defector_abandoned"* (360 days)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_war.41.a`

### Effects

- **The owner:**
  - Huge Fixed Influence Cost: **yes**
- **Target "war country defector":**
  - **Add Static War Exhaustion:**
    - Attacker: Root.Owner
    - Location: Root.Capital Scope
    - +0.01 Value For Planet Destruction

## Triggered By (1)

Events that fire this event:

- [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.40.md) (`STH_war.40`) - via option 3 "It is not worth the risk."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Incoming Tactical Information](https://www.stnewhorizons.org/ai/events/STH_war.1.md) (`STH_war.1`)
- depth 1: [`STH_war.0`](https://www.stnewhorizons.org/ai/events/STH_war.0.md)
- depth 2: [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.40.md) (`STH_war.40`)
- depth 3: [Inbound Transmission from Enemy station](https://www.stnewhorizons.org/ai/events/STH_war.41.md) (`STH_war.41`) <- **this event**

## Flags set by this event

`sth_war_defector_abandoned`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
