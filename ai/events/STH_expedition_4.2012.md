# Three Year Mission 1: Ancient Civilisation - Research found

- **Type:** Event
- **ID:** `STH_expedition_4.2012`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2012](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Ancient Civilisation - Research found (text key `STH_expedition.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Our survey teams could find little of any real physical value amongst the ruins, but the ancient storage banks contain terabytes of information on projects that will provide our scientists with much needed research and data once it is deciphered. We should extract what we can from these systems.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (1)

1. Begin the download.

## Option 1 of 1: Begin the download.

Button text key: `STH_expedition.12.a`

### Effects

- **Randomly choose one of:**
  - **33:**
    - Large Plus Fixed Engineering Reward: **yes**
  - **33:**
    - Large Plus Fixed Society Reward: **yes**
  - **33:**
    - **Target "sth expedition Leader hero 1":**
      - +300 Add Experience

## Triggered By (1)

Events that fire this event:

- [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2011.md) (`STH_expedition_4.2011`) - via option 1 "Begin the investigation."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2011.md) (`STH_expedition_4.2011`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2011.md) (`STH_expedition_4.2011`)
- depth 1: [Three Year Mission 1: Ancient Civilisation - Research found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2012.md) (`STH_expedition_4.2012`) <- **this event**
- depth 1: [Three Year Mission 1: Ancient Civilisation - Weapons!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2013.md) (`STH_expedition_4.2013`)
- depth 1: [Three Year Mission 1: Ancient Civilisation - Nothing](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2014.md) (`STH_expedition_4.2014`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
