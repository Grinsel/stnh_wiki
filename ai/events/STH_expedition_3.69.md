# Three Year Mission 3: Ancient Starbase

- **Type:** Event
- **ID:** `STH_expedition_3.69`
- **Listed in:** [Events > STH_expedition_3](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-3.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.69](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_3&selectedEvent=STH_expedition_3.69)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_3` (faction: generic, category: misc, 27 events)
- **Title:** Three Year Mission 3: Ancient Starbase (text key `STH_expedition.69.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ancientCapsule1` ([image](https://www.stnewhorizons.org/pictures/ancientCapsule1.webp))
- **Source file:** `STH_expedition_events_3.txt`

## Description

Our survey teams have uncovered the remains of the vast arrays of weapons outfitted onboard the station. Whilst consider ancient by our standards these weapons have a unique biological component that could still provide deadly.

We have two options, restart the facility and keep these deadly and unethical weapons or destroy the facility to ensure they can never be used to harm again.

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

## Options (2)

1. Destroy the facility.
2. Restart the facility.

## Option 1 of 2: Destroy the facility.

Button text key: `STH_expedition.69.a`

### Effects

- Gain Engineering Research +100, Influence +100

## Option 2 of 2: Restart the facility.

Button text key: `STH_expedition.69.b`

### Effects

- Gain Alloys +500, Deuterium +50, Pergium +50, Influence -100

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
- depth 6: [Three Year Mission 3: Ancient Starbase](https://www.stnewhorizons.org/ai/events/STH_expedition_3.69.md) (`STH_expedition_3.69`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
