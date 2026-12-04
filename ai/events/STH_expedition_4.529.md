# Diplomatic Failure

- **Type:** Event
- **ID:** `STH_expedition_4.529`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.529](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.529)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Diplomatic Failure (text key `STH_expedition_4.529.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_bad` ([image](https://www.stnewhorizons.org/pictures/diplomacy_bad.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

As all parties leave the conference room, it is clear that no agreement has been reached, with the situation possibly even having worsened. The likelihood of peace being brokered anytime soon seems further away following the meeting.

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

## Options (1)

1. Diplomacy has failed.

## Option 1 of 1: Diplomacy has failed.

Button text key: `STH_expedition_4.529.a`

### Effects

- ***Behind the scenes:***
  - **Add Trust:**
    - `amount = -50`
    - Who: Event Target:STH Expedition 4 Rival 1
  - Apply opinion modifier *"opinion_failed_conference"* towards Target "STH expedition 4 rival 1"
  - Apply opinion modifier *"opinion_failed_conference"* towards Target "STH expedition 4 rival 2"
  - **Add Trust:**
    - `amount = -50`
    - Who: Event Target:STH Expedition 4 Rival 2
  - **Target "STH expedition 4 rival 1":**
    - **Add Trust:**
      - `amount = -50`
      - Who: Event Target:STH Expedition 4 Rival 2
    - **Add Trust:**
      - `amount = -50`
      - Who: Root
    - End Rivalry: Event Target:STH Expedition 4 Rival 2
    - Apply opinion modifier *"opinion_failed_conference"* towards Target "STH expedition 4 rival 2"
    - Apply opinion modifier *"opinion_failed_conference"* towards The root scope
    - **Add Casus Belli:**
      - Type: Cb Revenge
      - Who: Event Target:STH Expedition 4 Rival 2
      - `days = 360`
  - **Target "STH expedition 4 rival 2":**
    - **Add Trust:**
      - `amount = -50`
      - Who: Event Target:STH Expedition 4 Rival 1
    - End Rivalry: Event Target:STH Expedition 4 Rival 1
    - **Add Trust:**
      - `amount = -50`
      - Who: Root
    - Apply opinion modifier *"opinion_failed_conference"* towards Target "STH expedition 4 rival 1"
    - Apply opinion modifier *"opinion_failed_conference"* towards The root scope
    - **Add Casus Belli:**
      - Type: Cb Revenge
      - Who: Event Target:STH Expedition 4 Rival 1
      - `days = 360`
  - **If the following is true:**
    - Country flag *"STH_expedition_4_sabotage"* is set
  - **Then do:**
    - **Target "STH expedition 4 rival 2":**
      - **Randomly choose one of:**
        - **50:**
          - **Declare War:**
            - **Target:** event_target:STH_expedition_4_rival_1
            - Attacker War Goal: Wg Revenge
        - **50:**

## Triggered By (1)

Events that fire this event:

- [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.526.md) (`STH_expedition_4.526`) - via option 1 "Apply maximum effort.", option 2 "Host the conference.", option 3 "Sabotage the conference."

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.520.md) (`STH_expedition_4.520`)
- depth 2: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.521.md) (`STH_expedition_4.521`)
- depth 3: [Diplomatic Conference.](https://www.stnewhorizons.org/ai/events/STH_expedition_4.522.md) (`STH_expedition_4.522`)
- depth 4: [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.526.md) (`STH_expedition_4.526`)
- depth 5: [Diplomatic Failure](https://www.stnewhorizons.org/ai/events/STH_expedition_4.529.md) (`STH_expedition_4.529`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
