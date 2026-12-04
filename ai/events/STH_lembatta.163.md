# Opportunity: Establish a Havenfall Monitor

- **Type:** Event
- **ID:** `STH_lembatta.163`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.163](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.163)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** Opportunity: Establish a Havenfall Monitor (text key `STH_lembatta.163.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

Havenfall's quarantine anchor needs a permanent monitoring platform before its medical archives can be handled safely. A construction ship can establish the station and ensure that any future warning is detected early.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"lembatta_havenfall_monitor_unlocked"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Quarantine World
    - **Enable special project:**
      - Name: Establish the Havenfall Quarantine Monitor
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_havenfall_monitor_unlocked"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (2)

Events that fire this event:

- [Havenfall](https://www.stnewhorizons.org/ai/events/STH_lembatta.105.md) (`STH_lembatta.105`) - via its own effects (not a specific option)
- [Lembatta Expedition Log](https://www.stnewhorizons.org/ai/events/STH_lembatta.160.md) (`STH_lembatta.160`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`)
- depth 1: [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`)
- depth 2: [Lembatta Expedition Log](https://www.stnewhorizons.org/ai/events/STH_lembatta.160.md) (`STH_lembatta.160`)
- depth 3: [Opportunity: Establish a Havenfall Monitor](https://www.stnewhorizons.org/ai/events/STH_lembatta.163.md) (`STH_lembatta.163`) <- **this event**

## Flags set by this event

`lembatta_havenfall_monitor_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
