# Three Year Mission 1: Primitive Culture Found

- **Type:** Event
- **ID:** `STH_expedition_4.2015`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2015](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Primitive Culture Found (text key `STH_expedition.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talax` ([image](https://www.stnewhorizons.org/pictures/talax.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Our probes have found a pre-warp culture, and our on-board anthropologists would like to take a closer look whilst taking every precaution not to interfere with the development of these people. We maybe able to view a glimpse of how our own civilisation developed into the thriving culture we have today.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (2)

1. Let's investigate.
2. Ignore.

## Option 1 of 2: Let's investigate.

Button text key: `STH_expedition.15.a`

### Effects

- **Randomly choose one of:**
  - **60:**
    - *Log: "STH_expedition_4.2015 - OK"*
    - Trigger event [STH_expedition_4.2016](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2016.md) after 5 days (random delay up to 1 days)
  - **40:**
    - *Log: "STH_expedition_4.2015 - Disastor"*
    - Trigger event [STH_expedition_4.2017](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2017.md) after 5 days (random delay up to 1 days)

### Triggers events

- [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2016.md) (`STH_expedition_4.2016`)
- [Three Year Mission 1: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2017.md) (`STH_expedition_4.2017`)

## Option 2 of 2: Ignore.

Button text key: `STH_expedition.15.b`

## Triggers (2)

Events this event fires:

- [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2016.md) (`STH_expedition_4.2016`) - from option 1
- [Three Year Mission 1: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2017.md) (`STH_expedition_4.2017`) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2015.md) (`STH_expedition_4.2015`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2015.md) (`STH_expedition_4.2015`) <- **this event**
- depth 1: [Three Year Mission 1: Primitive Culture Found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2016.md) (`STH_expedition_4.2016`)
- depth 1: [Three Year Mission 1: Primitive Culture - Disaster!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2017.md) (`STH_expedition_4.2017`)
- depth 2: [Three Year Mission 1: Primitive Culture Saved](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2018.md) (`STH_expedition_4.2018`)
- depth 2: [Three Year Mission 1: Unable to save primitive culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2019.md) (`STH_expedition_4.2019`)
- depth 2: [Three Year Mission 1: Crew lost](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2020.md) (`STH_expedition_4.2020`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
