# A new 3 year mission awaits our Flagship

- **Type:** Event
- **ID:** `STH_expedition.400`
- **Listed in:** [Events > STH_expedition](https://www.stnewhorizons.org/ai/events/groups/sth-expedition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.400](https://www.stnewhorizons.org/events.html?namespace=STH_expedition&selectedEvent=STH_expedition.400)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition` (faction: generic, category: misc, 31 events)
- **Title:** A new 3 year mission awaits our Flagship (text key `STH_expedition.400.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_expedition_events.txt`

## Description

Deep space missions are the pinnacle of exploration and discovery, the perfect opportunity for our Flagships which are crewed by the best minds in the fleet. The aim is to seek out new life and new civilisations, boldly going where no one has gone before

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set
- **Any one of:**
  - **All of:**
    - Is Tng Era: **no**
    - Years passed: more than 55
  - **All of:**
    - Is Tng Era: **yes**
    - Years passed: more than 15
- Is player-controlled
- Is at peace
- Is a normal country
- Is not a Machine Empire
- Country flag *"united_earth"* is set OR Country flag *"united_federation_of_planets"* is set
- **Not:** Country flag *"the_borg_collective"* is set
- **For any owned ship where:**
  - **Any one of:**
    - Ship flag *"flag_ship_nx"* is set
    - Ship flag *"flag_ship_constitution"* is set
    - Ship flag *"flag_ship_excelsior"* is set
    - Ship flag *"flag_ship_ambassador"* is set
    - Ship flag *"flag_ship_galaxy"* is set
    - Ship flag *"flag_ship_sovereign"* is set
- **None of these:**
  - Country flag *"sth_expedition_flag_reject"* is set
  - Country flag *"sth_expedition_flag_delay"* is set
  - Country flag *"sth_expedition_flag_ongoing"* is set

## Options (2)

1. Boldly go.
2. Now is not the time.

## Option 1 of 2: Boldly go.

Button text key: `STH_expedition.400.a`

### Effects

- Trigger event [STH_expedition.401](https://www.stnewhorizons.org/ai/events/STH_expedition.401.md) after 4 days

### Triggers events

- [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.401.md) (`STH_expedition.401`)

## Option 2 of 2: Now is not the time.

Button text key: `STH_expedition.400.b`

### Effects

- Set country flag *"sth_expedition_flag_reject"* (360 days)

### Flags set

`sth_expedition_flag_reject`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition.399`](https://www.stnewhorizons.org/ai/events/STH_expedition.399.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.401.md) (`STH_expedition.401`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_expedition.399`](https://www.stnewhorizons.org/ai/events/STH_expedition.399.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_expedition.399`](https://www.stnewhorizons.org/ai/events/STH_expedition.399.md)
- depth 1: [A new 3 year mission awaits our Flagship](https://www.stnewhorizons.org/ai/events/STH_expedition.400.md) (`STH_expedition.400`) <- **this event**
- depth 2: [Send a ship to prepare](https://www.stnewhorizons.org/ai/events/STH_expedition.401.md) (`STH_expedition.401`)
- depth 3: [Where no man has gone before](https://www.stnewhorizons.org/ai/events/STH_expedition.403.md) (`STH_expedition.403`)

## Flags set by this event

`sth_expedition_flag_reject`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
