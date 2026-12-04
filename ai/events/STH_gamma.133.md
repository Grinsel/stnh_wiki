# Asteroid Colony

- **Type:** Event
- **ID:** `STH_gamma.133`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.133](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.133)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Asteroid Colony (text key `STH_gamma.133.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_first_contact` ([image](https://www.stnewhorizons.org/pictures/first_contact.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

On beaming down to the colony, the colony leader introduced themselves to \[gamma_leader_name.GetName\] as being part of an advanced team from a species called the Stakoron who had left their homeworld many year ago. The Stakorons seem extremely pleased to have met the away team and offer them a rare crystal that forms naturally on this asteroid, seemingly unaware of its importance.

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

## Options (2)

1. Take the Crystal.
2. Politely refuse.

## Option 1 of 2: Take the Crystal.

Button text key: `STH_gamma.133.a`

### Effects

- **The leader:**
  - +50 Add Experience
- **The owner:**
  - Gain Influence -250, Time Crystal +50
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

## Option 2 of 2: Politely refuse.

Button text key: `STH_gamma.133.b`

### Effects

- **The leader:**
  - +150 Add Experience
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

- [Unusual Asteroid Detected](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (`STH_gamma.130`) - via option 3 "Accept the invitation."

## Triggers (1)

Events this event fires:

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 1, option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Unusual Asteroid Detected](https://www.stnewhorizons.org/ai/events/STH_gamma.130.md) (`STH_gamma.130`)
- depth 3: [Asteroid Colony](https://www.stnewhorizons.org/ai/events/STH_gamma.133.md) (`STH_gamma.133`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
