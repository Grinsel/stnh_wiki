# Diplomatic Conference Accepted

- **Type:** Event
- **ID:** `STH_expedition_4.526`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.526](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.526)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Diplomatic Conference Accepted (text key `STH_expedition_4.526.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_good` ([image](https://www.stnewhorizons.org/pictures/diplomacy_good.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

It appears that both \[STH_expedition_4_rival_1.GetName\] and \[STH_expedition_4_rival_2.GetName\] have been persuaded by \[sth_expedition_hero_Leader_1.GetName\] to come together for peace talks hosted onboard \[sth_expedition_hero_Leader_1.GetName\]'s ship.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"STH_expedition_4_rival_1"* is set
  - Remember this as target *"STH_expedition_4_rival_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"STH_expedition_4_rival_2"* is set
  - Remember this as target *"STH_expedition_4_rival_2"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*
  - +50 Add Experience

## Options (3)

1. Apply maximum effort.
2. Host the conference.
3. Sabotage the conference.

## Option 1 of 3: Apply maximum effort.

Button text key: `STH_expedition_4.526.a`

### Effects

- Gain Unity -250
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_expedition_4.528](https://www.stnewhorizons.org/ai/events/STH_expedition_4.528.md) after 1 days
    - **20:**
      - Trigger event [STH_expedition_4.529](https://www.stnewhorizons.org/ai/events/STH_expedition_4.529.md) after 1 days

### Triggers events

- [Diplomatic Success](https://www.stnewhorizons.org/ai/events/STH_expedition_4.528.md) (`STH_expedition_4.528`)
- [Diplomatic Failure](https://www.stnewhorizons.org/ai/events/STH_expedition_4.529.md) (`STH_expedition_4.529`)

## Option 2 of 3: Host the conference.

Button text key: `STH_expedition_4.526.b`

### Effects

- Medium Fixed Unity Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_expedition_4.528](https://www.stnewhorizons.org/ai/events/STH_expedition_4.528.md) after 1 days
    - **40:**
      - Trigger event [STH_expedition_4.529](https://www.stnewhorizons.org/ai/events/STH_expedition_4.529.md) after 1 days

### Triggers events

- [Diplomatic Success](https://www.stnewhorizons.org/ai/events/STH_expedition_4.528.md) (`STH_expedition_4.528`)
- [Diplomatic Failure](https://www.stnewhorizons.org/ai/events/STH_expedition_4.529.md) (`STH_expedition_4.529`)

## Option 3 of 3: Sabotage the conference.

Button text key: `STH_expedition_4.526.c`

### Effects

- Medium Fixed Influence Cost: **yes**
- Set country flag *"STH_expedition_4_sabotage"* (15 days)
- ***Behind the scenes:***
  - Trigger event [STH_expedition_4.529](https://www.stnewhorizons.org/ai/events/STH_expedition_4.529.md) after 1 days

### Triggers events

- [Diplomatic Failure](https://www.stnewhorizons.org/ai/events/STH_expedition_4.529.md) (`STH_expedition_4.529`)

### Flags set

`STH_expedition_4_sabotage`

## Triggered By (1)

Events that fire this event:

- [Diplomatic Conference.](https://www.stnewhorizons.org/ai/events/STH_expedition_4.522.md) (`STH_expedition_4.522`) - via option 1 "Accept."

## Triggers (2)

Events this event fires:

- [Diplomatic Success](https://www.stnewhorizons.org/ai/events/STH_expedition_4.528.md) (`STH_expedition_4.528`) - from option 1, option 2
- [Diplomatic Failure](https://www.stnewhorizons.org/ai/events/STH_expedition_4.529.md) (`STH_expedition_4.529`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.520.md) (`STH_expedition_4.520`)
- depth 2: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.521.md) (`STH_expedition_4.521`)
- depth 3: [Diplomatic Conference.](https://www.stnewhorizons.org/ai/events/STH_expedition_4.522.md) (`STH_expedition_4.522`)
- depth 4: [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.526.md) (`STH_expedition_4.526`) <- **this event**

## Flags set by this event

`STH_expedition_4_sabotage`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
