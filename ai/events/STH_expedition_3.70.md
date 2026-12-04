# Three Year Mission 3: No data found

- **Type:** Event
- **ID:** `STH_expedition_3.70`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.70](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.70)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 3: No data found (text key `STH_expedition.70.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ancientCapsule1` ([image](https://www.stnewhorizons.org/pictures/ancientCapsule1.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

Our teams have investigated the ruined base but were unable to uncover anything or value.

It seems we will never understand what happened here, the Captain marks the location in their log and orders the ship to continue on the mission.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_leader_3"* is set
  - Remember this as target *"sth_expedition_leader_3"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_3"* is set
  - Remember this as target *"sth_expedition_ship_3"*

## Options (1)

1. Time to continue the mission.

## Option 1 of 1: Time to continue the mission.

Button text key: `STH_expedition.70.a`

### Effects

- **Target "sth expedition leader 3":**
  - +500 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 3: Mysterious Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.67.md) (`STH_expedition_3.67`) - via option 1 "Send in a team."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [Three Year Mission 3: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.502.md) (`STH_expedition.502`)
- depth 4: [`STH_expedition_3.60`](https://www.stnewhorizons.org/ai/events/STH_expedition_3.60.md)
- depth 5: [Three Year Mission 3: Mysterious Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.67.md) (`STH_expedition_3.67`)
- depth 6: [Three Year Mission 3: No data found](https://www.stnewhorizons.org/ai/events/STH_expedition_3.70.md) (`STH_expedition_3.70`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
