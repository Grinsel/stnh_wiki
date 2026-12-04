# The Quickening

- **Type:** Event
- **ID:** `STH_gamma.122`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.122](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.122)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** The Quickening (text key `STH_gamma.122.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_quickening2` ([image](https://www.stnewhorizons.org/pictures/the_quickening_2.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

The species on the planet belong call themselves the Teplans and explain that they were once a powerful space faring culture, however they refused to submit to the rule of the neighbouring Dominion. After a fierce battle the Teplan forces were destroyed and as punishment for their defiance an incurable plague was placed on them by the Vorta scientists.

Without warning the blight each teplan carries could quicken and bring a painful death.

A stark reminder to anyone who dares to defy the might of the Founders.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set
    - **Not:** Country flag *"gamma_mission_teplan"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"gamma_mission_teplan"*
- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (2)

1. Attempt to find a cure.
2. Leave the planet.

## Option 1 of 2: Attempt to find a cure.

Button text key: `STH_gamma.122.a`

### Requires

The option can only be picked if:

- **The owner:**
  - Has Cordrazine: Amount: more than 50

### Effects

- **The owner:**
  - Gain Cordrazine -50
- Trigger event [STH_gamma.123](https://www.stnewhorizons.org/ai/events/STH_gamma.123.md) after 10 days (random delay up to 5 days)

### Triggers events

- [`STH_gamma.123`](https://www.stnewhorizons.org/ai/events/STH_gamma.123.md)

## Option 2 of 2: Leave the planet.

Button text key: `STH_gamma.122.b`

### Effects

- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_fleet_1"* is set
- **Then do:**
  - Trigger event [STH_gamma.201](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) after 360 days (random delay up to 30 days)
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_fleet_2"* is set
- **Then do:**
  - Trigger event [STH_gamma.203](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) after 360 days (random delay up to 30 days)
- **If the following is true:**
  - **The fleet:**
    - Fleet flag *"gamma_mission_fleet_3"* is set
- **Then do:**
  - Trigger event [STH_gamma.203](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) after 360 days (random delay up to 30 days)

### Triggers events

- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md)
- [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md)

## Triggered By (1)

Events that fire this event:

- [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.121.md) (`STH_gamma.121`) - via option 1 "Investigate this further."

## Triggers (3)

Events this event fires:

- [`STH_gamma.123`](https://www.stnewhorizons.org/ai/events/STH_gamma.123.md) - from option 1
- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) - from option 2
- [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) - from option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md)
- depth 4: [The Quickening](https://www.stnewhorizons.org/ai/events/STH_gamma.122.md) (`STH_gamma.122`) <- **this event**

## Flags set by this event

`gamma_mission_teplan`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
