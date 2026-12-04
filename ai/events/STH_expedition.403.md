# Where no man has gone before

- **Type:** Event
- **ID:** `STH_expedition.403`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.403](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.403)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** Where no man has gone before (text key `STH_expedition.403.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

The deep space exploration mission is ready to begin.

The Flagship and leader will be locked and unavailable for the duration of the three years, but will be provided with a unique opportunity to gain experience, rare bonuses and rewards for their service.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"sth_expedition_recalled"* is set

## Options (3)

1. Begin the expedition.
2. Cancel the expedition.
3. Warning: You can only send a Flagship.

## Option 1 of 3: Begin the expedition.

Button text key: `STH_expedition.403.a`

### Requires

The option can only be picked if:

- **The owner:**
  - **None of the following:**
    - **Any Situation:**
      - Is Situation Type: Flagship Expedition: To Boldly Go

### Shows if

The option is only shown if:

- **Any one of:**
  - Ship flag *"hero_ship"* is set
  - Ship flag *"flag_ship"* is set
  - **The leader:**
    - Is Heroic Leader: **yes**
- **None of the following:**
  - **The owner:**
    - Country flag *"sth_expedition_flag_ongoing"* is set

### Effects

- **The owner:**
  - Gain Energy Credits -1000, Trained Officers -20
  - **Start Situation:**
    - Type: Flagship Expedition: To Boldly Go
    - **Target:** root.owner
- Set ship flag *"sth_expedition_hero_ship"*
- **The fleet:**
  - Set Event Locked: **yes**
  - **The leader:**
    - Gain trait: **On an Expedition**
    - Set leader flag *"sth_expedition_hero_Leader_1"*
    - Remember this globally as target *"sth_expedition_hero_Leader_1"*
- **The root scope:**
  - ***Behind the scenes:***
    - Remember this as target *"sth_expedition_hero_fleet"*
    - Set ship flag *"sth_expedition_hero_fleet"*
    - **The fleet:**
      - Set fleet flag *"sth_expedition_hero_fleet"*
      - Set Event Locked: **yes**

### Flags set

`sth_expedition_hero_fleet`, `sth_expedition_hero_Leader_1`, `sth_expedition_hero_ship`

## Option 2 of 3: Cancel the expedition.

Button text key: `STH_expedition.403.b`

### Effects

- **The owner:**
  - Set country flag *"sth_expedition_reject"* (360 days)

### Flags set

`sth_expedition_reject`

## Option 3 of 3: Warning: You can only send a Flagship.

Button text key: `STH_expedition.403.c`

### Shows if

The option is only shown if:

- **None of these:**
  - Ship flag *"hero_ship"* is set
  - Ship flag *"flag_ship"* is set

### Effects

- **The owner:**
  - Trigger event [STH_expedition.401](https://www.stnewhorizons.org/ai/events/STH_expedition.401.md) after 5 days

### Triggers events

- [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.401.md) (`STH_expedition.401`)

## Triggers (1)

Events this event fires:

- [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.401.md) (`STH_expedition.401`) - from option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_expedition.399`](https://www.stnewhorizons.org/ai/events/STH_expedition.399.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition.399`](https://www.stnewhorizons.org/ai/events/STH_expedition.399.md)
- depth 1: [A new 3 year mission awaits our Flagship](https://www.stnewhorizons.org/ai/events/STH_expedition.400.md) (`STH_expedition.400`)
- depth 2: [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.401.md) (`STH_expedition.401`)
- depth 3: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.403.md) (`STH_expedition.403`) <- **this event**

## Flags set by this event

`sth_expedition_hero_fleet`, `sth_expedition_hero_Leader_1`, `sth_expedition_hero_ship`, `sth_expedition_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
