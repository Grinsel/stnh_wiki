# Opportunity: Establish the Lembatta Accord Field Office

- **Type:** Event
- **ID:** `STH_lembatta.164`
- **Listed in:** [Events > STH_lembatta](groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.164](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.164)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** Opportunity: Establish the Lembatta Accord Field Office (text key `STH_lembatta.164.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The Accord has resolved Lembatta's immediate crisis, but its archives, quarantine protocols, and new Renao partnership need a permanent civilian presence. A construction ship can establish the Lembatta Accord Field Office at the Acheron Beacon, turning the expedition's discoveries into a continuing but carefully limited mission.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Country flag *"lembatta_accord_field_office_unlocked"* is set
- **Then do:**
  - **Random Galaxy Planet:**
    - **Where:**
      - Has Carrier Flag: Lembatta Outer Buoy
    - **Enable special project:**
      - Name: Establish the Lembatta Accord Field Office
      - Location: This
      - Owner: Root
  - Set country flag *"lembatta_accord_field_office_unlocked"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [The Lembatta Accord](STH_lembatta.302.md) (`STH_lembatta.302`) - via option 1 "Open the joint Acheron Observatory.", option 2 "Welcome Liralan Sera as the Federation liaison.", option 3 "Ratify the cultural partnership.", option 4 "Activate the supervised security relay.", option 5 "Renew the provisional Accord."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [The Citadel Node](STH_lembatta.106.md) (`STH_lembatta.106`); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Citadel Node](STH_lembatta.106.md) (`STH_lembatta.106`)
- depth 1: [The Judgment of Lembatta](STH_lembatta.200.md) (`STH_lembatta.200`)
- depth 2: [`STH_lembatta.205`](STH_lembatta.205.md)
- depth 2: [The Renao Emerge](STH_lembatta.210.md) (`STH_lembatta.210`)
- depth 2: [A Cautious Opening](STH_lembatta.220.md) (`STH_lembatta.220`)
- depth 2: [War in the Red Lanes](STH_lembatta.230.md) (`STH_lembatta.230`)
- depth 2: [Resistance on Onferin](STH_lembatta.240.md) (`STH_lembatta.240`)
- depth 2: [The Acheron Record](STH_lembatta.300.md) (`STH_lembatta.300`)
- depth 3: [The Renao Delegation](STH_lembatta.301.md) (`STH_lembatta.301`)
- depth 4: [The Lembatta Accord](STH_lembatta.302.md) (`STH_lembatta.302`)
- depth 5: [Opportunity: Establish the Lembatta Accord Field Office](STH_lembatta.164.md) (`STH_lembatta.164`) <- **this event**

## Flags set by this event

`lembatta_accord_field_office_unlocked`

---

[Events index](index.md) | [All areas](../index.md)
