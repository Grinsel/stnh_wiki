# Three Year Mission 2: Crew lost

- **Type:** Event
- **ID:** `STH_expedition_2.45`
- **Listed in:** [Events > STH_expedition_2](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-2.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.45](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_2&selectedEvent=STH_expedition_2.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_2` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 2: Crew lost (text key `STH_expedition.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_deadOfficer` ([image](https://www.stnewhorizons.org/pictures/deadOfficer.webp))
- **Source file:** `STH_expedition_events_2.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\], I am sorry to report that our expedition has come to an early end. The last log indicated that the crew attempted to deflect an asteroid with a tractor beam, however it appears they were unsuccessful and caught up in the rock field. The ship and crew were lost with all hands.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_2"* is set
  - Remember this as target *"sth_expedition_leader_2"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_2"* is set
  - Remember this as target *"sth_expedition_ship_2"*

## Options (1)

1. A tragic situation.

## Option 1 of 1: A tragic situation.

Button text key: `STH_expedition.45.a`

### Effects

- Gain Unity -50, Influence -100
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_2"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_fleet_2"* is set
  - Remove fleet flag *"sth_expedition_fleet_2"*
  - Set Event Locked: **no**
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Expedition: To Boldly Go
  - Abort Situation: This

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 2: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.42.md) (`STH_expedition_2.42`) - via option 3 "Prepare a rescue."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 2: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.501.md) (`STH_expedition.501`)
- depth 4: [`STH_expedition_2.31`](https://www.stnewhorizons.org/ai/events/STH_expedition_2.31.md)
- depth 5: [Three Year Mission 2: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_2.40.md) (`STH_expedition_2.40`)
- depth 6: [Three Year Mission 2: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_2.42.md) (`STH_expedition_2.42`)
- depth 7: [Three Year Mission 2: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_2.45.md) (`STH_expedition_2.45`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
