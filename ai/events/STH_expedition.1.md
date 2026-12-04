# A new 3 year mission awaits

- **Type:** Event
- **ID:** `STH_expedition.1`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.1](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** A new 3 year mission awaits (text key `STH_expedition.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

Deep space missions are the pinnacle of exploration and discovery, bringing out the best and empire has to offer. Testing an empire's ships, crew and captains in the process of the three year mission with the aim is to seek out new life and new civilisations, boldly going where no man, woman or alien has gone before.

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 50
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 15
- Is player-controlled
- Is at peace
- Is a normal country
- Is not a Machine Empire
- Is Infester: **no**
- Is not an Assimilator
- Is Undine Empire: **no**
- **None of these:**
  - Country flag *"sth_expedition_reject"* is set
  - Country flag *"sth_expedition_delay"* is set
  - Country flag *"sth_expedition_recalled"* is set
- **Not all of these:**
  - **Any Situation:**
    - Is Situation Type: Expedition: To Boldly Go
  - **Any Situation:**
    - Is Situation Type: Expedition: To Boldly Go
  - **Any Situation:**
    - Is Situation Type: Expedition: To Boldly Go

## Options (2)

1. Boldly go.
2. Now is not the time.

## Option 1 of 2: Boldly go.

Button text key: `STH_expedition.1.a`

### Effects

- Trigger event [STH_expedition.2](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) after 3 days

### Triggers events

- [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`)

## Option 2 of 2: Now is not the time.

Button text key: `STH_expedition.1.b`

### Effects

- Set country flag *"sth_expedition_reject"* (360 days)

### Flags set

`sth_expedition_reject`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`) - from option 1

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition.0`](https://www.stnewhorizons.org/ai/events/STH_expedition.0.md)
- depth 1: [A new 3 year mission awaits](https://www.stnewhorizons.org/ai/events/STH_expedition.1.md) (`STH_expedition.1`) <- **this event**
- depth 2: [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.2.md) (`STH_expedition.2`)
- depth 3: [Recall Expeditions](https://www.stnewhorizons.org/ai/events/STH_expedition.5001.md) (`STH_expedition.5001`)
- depth 3: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2000.md) (`STH_expedition_4.2000`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.1001.md) (`STH_expedition.1001`)
- depth 4: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.4.md) (`STH_expedition.4`)
- depth 4: [`STH_expedition.5000`](https://www.stnewhorizons.org/ai/events/STH_expedition.5000.md)

## Flags set by this event

`sth_expedition_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
