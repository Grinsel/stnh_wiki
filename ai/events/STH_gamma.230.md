# Communications from the Tosk

- **Type:** Event
- **ID:** `STH_gamma.230`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.230](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.230)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** Communications from the Tosk (text key `STH_gamma.230.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `STH_expedition_gamma_events.txt`

## Description

Greetings \[gamma_leader_name.GetName\] my name is Eav'oq, I am contacting you in need of assistance, we are the Tosk, the hunted. I have escaped with a number of my race, we have been hunted for as long as we can remember.

I must get my people to freedom and we need your help.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"gamma_missions_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"gamma_mission_tosk"*
- **Pick a random country:**
  - **Where:**
    - Is player-controlled
  - **Create a new leader:**
    - Class: General
    - Name: Eav'Oq
    - Species: Event Target:ToskSpecies
    - +25 Set Age
    - Gender: Male
    - +2 Skill
    - **Effect:**
      - Set leader flag *"tosk_eavoq"*
      - Set leader flag *"sthero"*
  - **The newly created leader:**
    - Remember this as target *"tosk_eavoq"*
- Remember this as target *"gamma_ship_name"*
- **The leader:**
  - Remember this as target *"gamma_leader_name"*
- **The fleet:**
  - Remember this as target *"gamma_fleet_name"*

## Options (2)

1. We will help you.
2. We will not help you.

## Option 1 of 2: We will help you.

Button text key: `STH_gamma.230.a`

### Effects

- **The leader:**
  - +100 Add Experience
- Trigger event [STH_gamma.231](https://www.stnewhorizons.org/ai/events/STH_gamma.231.md) after 5 days

### Triggers events

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_gamma.231.md) (`STH_gamma.231`)

## Option 2 of 2: We will not help you.

Button text key: `STH_gamma.230.b`

### Effects

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"tosk_eavoq"* is set
    - **Kill leader:**
      - Show Notification: **no**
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

## Triggered By (6)

Events that fire this event:

- [`STH_gamma.201`](https://www.stnewhorizons.org/ai/events/STH_gamma.201.md) - via its own effects (not a specific option)
- [`STH_gamma.202`](https://www.stnewhorizons.org/ai/events/STH_gamma.202.md) - via its own effects (not a specific option)
- [`STH_gamma.203`](https://www.stnewhorizons.org/ai/events/STH_gamma.203.md) - via its own effects (not a specific option)
- [`STH_gamma.301`](https://www.stnewhorizons.org/ai/events/STH_gamma.301.md) - via its own effects (not a specific option)
- [`STH_gamma.302`](https://www.stnewhorizons.org/ai/events/STH_gamma.302.md) - via its own effects (not a specific option)
- [`STH_gamma.303`](https://www.stnewhorizons.org/ai/events/STH_gamma.303.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Inbound Communications](https://www.stnewhorizons.org/ai/events/STH_gamma.231.md) (`STH_gamma.231`) - from option 1
- [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`) - from option 2

## Event Chain

Part of a chain of 66 events linked by triggering. Chain start: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.4.md) (`STH_gamma.4`)
- depth 1: [`STH_gamma.102`](https://www.stnewhorizons.org/ai/events/STH_gamma.102.md)
- depth 2: [Gamma Quadrant... Intresting Planet on sensors](https://www.stnewhorizons.org/ai/events/STH_gamma.110.md) (`STH_gamma.110`)
- depth 3: [Time to return home](https://www.stnewhorizons.org/ai/events/STH_gamma.400.md) (`STH_gamma.400`)
- depth 4: [Communications from the Tosk](https://www.stnewhorizons.org/ai/events/STH_gamma.230.md) (`STH_gamma.230`) <- **this event**

## Flags set by this event

`gamma_mission_tosk`, `sthero`, `tosk_eavoq`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
