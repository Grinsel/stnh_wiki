# Our ship is taking heavy damage

- **Type:** Event
- **ID:** `STH_expedition.511`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.511](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.511)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Our ship is taking heavy damage (text key `STH_expedition.511.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

Several rounds of shots are exchanged with the hostile alien ship. After which our ship has already sustained heavy damage while the damage to the alien attacker is only light. With the hostile ship continuing its fire several heavy explosions rock our ship before it is finally completely destroyed.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Options (1)

1. This is a disaster.

## Option 1 of 1: This is a disaster.

Button text key: `STH_expedition.511.o`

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

## Triggered By (2)

Events that fire this event:

- [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) (`STH_expedition.507`) - via option 2 "Ignore the ship. Focus on the battle."
- [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.510.md) (`STH_expedition.510`) - via option 1 "Battle stations!"

## Event Chain

Part of a chain of 87 events linked by triggering. Chain start: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_1.1`](https://www.stnewhorizons.org/ai/events/STH_expedition_1.1.md)
- depth 1: [Three Year Mission 1: A derelict ship discovered](https://www.stnewhorizons.org/ai/events/STH_expedition.500.md) (`STH_expedition.500`)
- depth 2: [The faith of the crew](https://www.stnewhorizons.org/ai/events/STH_expedition.503.md) (`STH_expedition.503`)
- depth 3: [`STH_expedition.504`](https://www.stnewhorizons.org/ai/events/STH_expedition.504.md)
- depth 4: [An alien ship is closing fast](https://www.stnewhorizons.org/ai/events/STH_expedition.507.md) (`STH_expedition.507`)
- depth 5: [Our ship is taking heavy damage](https://www.stnewhorizons.org/ai/events/STH_expedition.511.md) (`STH_expedition.511`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
