# Asteroid Colony

- **Type:** Event
- **ID:** `STH_gamma.134`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.134](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.134)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Asteroid Colony (text key `STH_gamma.134.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_first_contact` ([image](https://www.stnewhorizons.org/pictures/first_contact.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

The crew from the \[gamma_fleet_name.GetName\] are introduced to the leaders of the colony, who explain that they are the frequent victims of pirate raids, which explains their reluctance to engage the fleet in open communication. Once the colonists are convinced we mean them no harm, they offer the away team a hearty meal, warm hospitality and a sample of the Deuterium they have been refining. Our tactical officer advised that with a sample of the fleets boronite the colony could improve their defences and stand a better chance of repelling further attacks.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*
- **The owner:**
  - Remember this as target *"gamma_mission_owner"*

## Options (2)

1. Provide the colony the Boronite.
2. They can take care of themselves.

## Option 1 of 2: Provide the colony the Boronite.

Button text key: `STH_gamma.134.a`

### Effects

- **The leader:**
  - +50 Add Experience
- **The owner:**
  - Gain Food +300, Deuterium +100, Omega Molecule -200, Influence +100, Unity +20
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Option 2 of 2: They can take care of themselves.

Button text key: `STH_gamma.134.b`

### Effects

- **The leader:**
  - +25 Add Experience
- **The owner:**
  - Gain Food +300, Deuterium +100
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_1"* is set
- **Then do:**
  - Move Gamma Expo Year 2: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_2"* is set
- **Then do:**
  - Move Gamma Expo Year 3: **yes**
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.400](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) after 360 days (random delay up to 30 days)

### Triggers events

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)

## Triggered By (1)

Events that fire this event:

- [Unusual Asteroid Detected](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (`STH_gamma.130`) - via option 4 "Accept the invitation.", option 5 "We will leave you alone."

## Triggers (1)

Events this event fires:

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 1, option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Unusual Asteroid Detected](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (`STH_gamma.130`)
- depth 3: [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.134.md) (`STH_gamma.134`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
