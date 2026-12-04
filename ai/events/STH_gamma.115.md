# Mission a disaster

- **Type:** Event
- **ID:** `STH_gamma.115`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.115](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.115)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Mission a disaster (text key `STH_gamma.115.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_crewDeath` ([image](https://www.stnewhorizons.org/pictures/crewDeath.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

The mission to retrieve the away team has ended in failure, whilst attempting to infiltrate the stronghold one of the team was spotted by the guards resulting in a fire fight.

Sadly not all of the away team were retrieved alive and a number of the native population were injured in the attempt.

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

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_gamma.115.a`

### Effects

- **The leader:**
  - -10 Add Experience
- **The owner:**
  - Gain Influence -50, Unity -10, Trained Officers -50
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

- [Away team captured!](https://www.stnewhorizons.org/ai/events/STH_gamma.113.md) (`STH_gamma.113`) - via option 1 "Send in rescue."

## Triggers (1)

Events this event fires:

- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 1

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Mission a disaster](https://www.stnewhorizons.org/ai/events/STH_gamma.115.md) (`STH_gamma.115`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
