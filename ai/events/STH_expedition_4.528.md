# Diplomatic Success

- **Type:** Event
- **ID:** `STH_expedition_4.528`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.528](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.528)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Diplomatic Success (text key `STH_expedition_4.528.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_good` ([image](https://www.stnewhorizons.org/pictures/diplomacy_good.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Following an intense series of discussions with \[STH_expedition_4_rival_1.GetName\] and \[STH_expedition_4_rival_2.GetName\] a major breakthrough has been made providing a significant improvement in the relationship between both countries.

Envoys from both side credit the work done by \[sth_expedition_hero_Leader_1.GetName\] as having a huge influence on the success of the talks.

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
  - +500 Add Experience

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_expedition_4.528.a`

### Effects

- ***Behind the scenes:***
  - **Add Trust:**
    - `amount = 50`
    - Who: Event Target:STH Expedition 4 Rival 1
  - Apply opinion modifier *"opinion_successful_conference"* towards Target "STH expedition 4 rival 1"
  - **Add Trust:**
    - `amount = 50`
    - Who: Event Target:STH Expedition 4 Rival 2
  - Apply opinion modifier *"opinion_successful_conference"* towards Target "STH expedition 4 rival 2"
  - **Target "STH expedition 4 rival 1":**
    - **Add Trust:**
      - `amount = 50`
      - Who: Event Target:STH Expedition 4 Rival 2
    - **Add Trust:**
      - `amount = 50`
      - Who: Root
    - Apply opinion modifier *"opinion_successful_conference"* towards Target "STH expedition 4 rival 2"
    - Apply opinion modifier *"opinion_successful_conference"* towards The root scope
  - **Target "STH expedition 4 rival 2":**
    - **Add Trust:**
      - `amount = 50`
      - Who: Event Target:STH Expedition 4 Rival 1
    - **Add Trust:**
      - `amount = 50`
      - Who: Root
    - Apply opinion modifier *"opinion_successful_conference"* towards Target "STH expedition 4 rival 1"
    - Apply opinion modifier *"opinion_successful_conference"* towards The root scope

## Triggered By (1)

Events that fire this event:

- [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.526.md) (`STH_expedition_4.526`) - via option 1 "Apply maximum effort.", option 2 "Host the conference."

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.520.md) (`STH_expedition_4.520`)
- depth 2: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.521.md) (`STH_expedition_4.521`)
- depth 3: [Diplomatic Conference.](https://www.stnewhorizons.org/ai/events/STH_expedition_4.522.md) (`STH_expedition_4.522`)
- depth 4: [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.526.md) (`STH_expedition_4.526`)
- depth 5: [Diplomatic Success](https://www.stnewhorizons.org/ai/events/STH_expedition_4.528.md) (`STH_expedition_4.528`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
