# The new ship withdraws from battle

- **Type:** Event
- **ID:** `STH_expedition.509`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.509](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.509)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** The new ship withdraws from battle (text key `STH_expedition.509.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

It seems that our attempts of convincing the new ship to help us were unsuccessful as unsure of who is who in the ongoing battle the ship withdraws all together. Worse still while trying to convince the new aliens of our innocence the hostile alien ship attacking us has scored several critical hits on our ship and after violent chain of explosions our ship is destroyed.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_expedition.509.a`

### Effects

- Medium Fixed Influence Cost: **yes**
- **If the following is true:**
  - **For any owned ship where:**
    - Ship flag *"sth_expedition_ship_1"* is set
- **Then do:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"sth_expedition_ship_1"* is set
    - **The fleet:**
      - **The leader:**
        - Lose trait: **On an Expedition**
    - Destroy Ship: THIS
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition: To Boldly Go
    - Abort Situation: This
- **If the following is true:**
  - **For any owned ship where:**
    - Ship flag *"sth_expedition_ship_2"* is set
- **Then do:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"sth_expedition_ship_2"* is set
    - **The fleet:**
      - **The leader:**
        - Lose trait: **On an Expedition**
    - Destroy Ship: THIS
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition: To Boldly Go
    - Abort Situation: This
- **If the following is true:**
  - **For any owned ship where:**
    - Ship flag *"sth_expedition_ship_3"* is set
- **Then do:**
  - **Pick a random owned ship:**
    - **Where:**
      - Ship flag *"sth_expedition_ship_3"* is set
    - **The fleet:**
      - **The leader:**
        - Lose trait: **On an Expedition**
    - Destroy Ship: THIS
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition: To Boldly Go
    - Abort Situation: This
- Remove country flag *"sth_expedition_1_ongoing"*
- Remove country flag *"STH_expedition1_year_1"*
- Remove country flag *"STH_expedition1_year_2"*
- Remove country flag *"STH_expedition1_year_3"*
- Remove country flag *"sth_expedition_2_ongoing"*
- Remove country flag *"STH_expedition2_year_1"*
- Remove country flag *"STH_expedition2_year_2"*
- Remove country flag *"STH_expedition2_year_3"*
- Remove country flag *"sth_expedition_3_ongoing"*
- Remove country flag *"STH_expedition3_year_1"*
- Remove country flag *"STH_expedition3_year_2"*
- Remove country flag *"STH_expedition3_year_3"*

## Triggered By (1)

Events that fire this event:

- [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) (`STH_expedition.507`) - via option 1 "Try to convince the new ship."

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md)
- depth 4: [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) (`STH_expedition.507`)
- depth 5: [The new ship withdraws from battle](https://www.stnewhorizons.org/ai/events/STH_expedition.509.md) (`STH_expedition.509`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
