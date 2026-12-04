# Recall Expeditions

- **Type:** Event
- **ID:** `STH_expedition.5001`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.5001](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.5001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Recall Expeditions (text key `STH_expedition.5001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_caretakerHome` ([image](https://www.stnewhorizons.org/pictures/caretakerHome.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

All expeditions have now been recalled back to \[Root.Capital.GetName\] and the expedition leaders are free to return to active service. They will be able to free to resume future expeditions after a short duration.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_ship"* is set
  - Set Location: Root.Capital Scope
  - Set Event Locked: **no**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_hero_ship"* is set
  - Remove fleet flag *"sth_expedition_hero_ship"*
  - Set Event Locked: **no**
  - **Set Location:**
    - **Target:** owner.capital_scope
    - +300 Distance
    - +100 Angle
  - Set Leader: Event Target:Sth Expedition Hero Leader 1
  - **The leader:**
    - Lose trait: **On an Expedition**
    - Remove leader flag *"sth_expedition_hero_Leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_1"* is set
  - Remove ship flag *"sth_expedition_ship_1"*
  - **The fleet:**
    - Set Event Locked: **no**
    - **Set Location:**
      - **Target:** owner.capital_scope
      - +300 Distance
      - +100 Angle
    - **The leader:**
      - Lose trait: **On an Expedition**
      - Remove leader flag *"sth_expedition_leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_2"* is set
  - Remove ship flag *"sth_expedition_ship_2"*
  - **The fleet:**
    - Set Event Locked: **no**
    - **Set Location:**
      - **Target:** owner.capital_scope
      - +300 Distance
      - +100 Angle
    - **The leader:**
      - Lose trait: **On an Expedition**
      - Remove leader flag *"sth_expedition_leader_2"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_hero_ship"* is set
  - Remove ship flag *"sth_expedition_hero_ship"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_hero_fleet"* is set
  - Remove fleet flag *"sth_expedition_hero_fleet"*
  - Set Event Locked: **no**
  - **Set Location:**
    - **Target:** owner.capital_scope
    - +300 Distance
    - +100 Angle
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*
  - Lose trait: **On an Expedition**
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_3"* is set
  - Remove ship flag *"sth_expedition_ship_3"*
  - **The fleet:**
    - Set Event Locked: **no**
    - **Set Location:**
      - **Target:** owner.capital_scope
      - +300 Distance
      - +100 Angle
    - **The leader:**
      - Lose trait: **On an Expedition**
      - Remove leader flag *"sth_expedition_leader_3"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship_1"* is set
  - Remove ship flag *"sth_expedition_ship_1"*
  - **The fleet:**
    - Set Event Locked: **no**
    - **Set Location:**
      - **Target:** owner.capital_scope
      - +300 Distance
      - +100 Angle
    - **The leader:**
      - Lose trait: **On an Expedition**
      - Remove leader flag *"sth_expedition_leader_1"*
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"sth_expedition_flagship"* is set
  - Remove fleet flag *"sth_expedition_flagship"*
  - Set Event Locked: **no**
  - **Set Location:**
    - **Target:** owner.capital_scope
    - +300 Distance
    - +100 Angle
  - Set Leader: Event Target:Sth Expedition Hero Leader 1
  - **The leader:**
    - Lose trait: **On an Expedition**
    - Remove leader flag *"sth_expedition_hero_Leader_1"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_flagship"* is set
  - **The fleet:**
    - Remove fleet flag *"sth_expedition_flagship"*
    - Set Event Locked: **no**
    - **Set Location:**
      - **Target:** owner.capital_scope
      - +300 Distance
      - +100 Angle
    - Set Leader: Event Target:Sth Expedition Hero Leader 1
  - Remove ship flag *"sth_expedition_flagship"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_hero_ship"* is set
  - **The fleet:**
    - Remove fleet flag *"sth_expedition_hero_ship"*
    - Set Event Locked: **no**
    - **Set Location:**
      - **Target:** owner.capital_scope
      - +300 Distance
      - +100 Angle
    - Set Leader: Event Target:Sth Expedition Hero Leader 1
  - Remove ship flag *"sth_expedition_hero_ship"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship"* is set
  - Remove ship flag *"sth_expedition_ship"*
  - **The fleet:**
    - Remove fleet flag *"sth_expedition_ship"*
    - Set Event Locked: **no**
    - **Set Location:**
      - **Target:** owner.capital_scope
      - +300 Distance
      - +100 Angle
    - Set Leader: Event Target:Sth Expedition Leader 1
    - **The leader:**
      - Lose trait: **On an Expedition**
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship2"* is set
  - Remove ship flag *"sth_expedition_ship2"*
  - **The fleet:**
    - Remove fleet flag *"sth_expedition_ship2"*
    - Set Event Locked: **no**
    - **Set Location:**
      - **Target:** owner.capital_scope
      - +300 Distance
      - +100 Angle
    - Set Leader: Event Target:Sth Expedition Leader 2
    - **The leader:**
      - Lose trait: **On an Expedition**
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"sth_expedition_ship3"* is set
  - Remove ship flag *"sth_expedition_ship3"*
  - **The fleet:**
    - Remove fleet flag *"sth_expedition_ship3"*
    - Set Event Locked: **no**
    - **Set Location:**
      - **Target:** owner.capital_scope
      - +300 Distance
      - +100 Angle
    - Set Leader: Event Target:Sth Expedition Leader 3
    - **The leader:**
      - Lose trait: **On an Expedition**

## Options (1)

1. Congratulations

## Option 1 of 1: Congratulations

Button text key: `sth_congratulations`

### Effects

- Set country flag *"sth_expedition_recalled"* (400 days)
- ***Behind the scenes:***
  - Remove country flag *"STH_expedition_hero1_year_1"*
  - Remove country flag *"STH_expedition_hero1_year_2"*
  - Remove country flag *"STH_expedition_hero1_year_3"*
  - Remove country flag *"sth_expedition_hero_1_ongoing"*
  - Remove country flag *"STH_expedition1_year_1"*
  - Remove country flag *"STH_expedition1_year_2"*
  - Remove country flag *"STH_expedition1_year_3"*
  - Remove country flag *"STH_expedition2_year_1"*
  - Remove country flag *"STH_expedition2_year_2"*
  - Remove country flag *"STH_expedition2_year_3"*
  - Remove country flag *"STH_expedition3_year_1"*
  - Remove country flag *"STH_expedition3_year_2"*
  - Remove country flag *"STH_expedition3_year_3"*
  - Remove country flag *"STH_expedition_flag_year_1"*
  - Remove country flag *"STH_expedition_flag_year_2"*
  - Remove country flag *"STH_expedition_flag_year_3"*
  - Remove country flag *"STH_expedition_hero_leader_1_dead"*
  - Remove country flag *"STH_expedition_hero_leader_2_dead"*
  - Remove country flag *"STH_expedition_hero_leader_3_dead"*
  - Remove country flag *"sth_expedition_leader_1_dead"*
  - Remove country flag *"sth_expedition_leader_2_dead"*
  - Remove country flag *"sth_expedition_leader_3_dead"*
  - Remove country flag *"sth_expedition_1_ongoing"*
  - Remove country flag *"sth_expedition_2_ongoing"*
  - Remove country flag *"sth_expedition_3_ongoing"*
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition: To Boldly Go
    - Abort Situation: This
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition: To Boldly Go
    - Abort Situation: This
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Expedition: To Boldly Go
    - Abort Situation: This
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Flagship Expedition: To Boldly Go
    - Abort Situation: This

### Flags set

`sth_expedition_recalled`

## Triggered By (4)

Events that fire this event:

- [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`) - via option 11 "End all Expeditions."
- [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.4.md) (`STH_expedition.4`) - via option 5 "End all Expeditions."
- [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.1001.md) (`STH_expedition.1001`) - via option 5 "End all Expeditions."
- [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2000.md) (`STH_expedition_4.2000`) - via option 6 "End all Expeditions."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md)
- depth 1: [A new 3 year mission awaits](https://www.stnewhorizons.org/ai/events/STH_expedition.1.md) (`STH_expedition.1`)
- depth 2: [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`)
- depth 3: [Recall Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) (`STH_expedition.5001`) <- **this event**
- depth 3: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2000.md) (`STH_expedition_4.2000`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.1001.md) (`STH_expedition.1001`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.4.md) (`STH_expedition.4`)
- depth 4: [`STH_expedition.5000`](https://www.stnewhorizons.org/ai/events/STH_expedition.5000.md)

## Flags set by this event

`sth_expedition_recalled`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
