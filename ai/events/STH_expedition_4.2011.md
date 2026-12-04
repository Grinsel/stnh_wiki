# Three Year Mission 1: Ancient Civilisation

- **Type:** Event
- **ID:** `STH_expedition_4.2011`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2011](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Ancient Civilisation (text key `STH_expedition.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_buildingDestroyed` ([image](https://www.stnewhorizons.org/pictures/buildingDestroyed.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Our scans have picked up the remains of an ancient civilisation - long since lost to time but possibly Tkonian in design. A more in-depth investigation will hopefully provide more information about the history of these long gone people.

Who knows what secrets lie within the ruin cities and desolate ships that scatter the system?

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

1. Begin the investigation.

## Option 1 of 1: Begin the investigation.

Button text key: `STH_expedition.11.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **33:**
      - Trigger event [STH_expedition_4.2012](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2012.md) after 3 days
    - **33:**
      - Trigger event [STH_expedition_4.2013](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2013.md) after 3 days
    - **33:**
      - Trigger event [STH_expedition_4.2014](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2014.md) after 3 days

### Triggers events

- [Three Year Mission 1: Ancient Civilisation - Research found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2012.md) (`STH_expedition_4.2012`)
- [Three Year Mission 1: Ancient Civilisation - Weapons!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2013.md) (`STH_expedition_4.2013`)
- [Three Year Mission 1: Ancient Civilisation - Nothing](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2014.md) (`STH_expedition_4.2014`)

## Triggers (3)

Events this event fires:

- [Three Year Mission 1: Ancient Civilisation - Research found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2012.md) (`STH_expedition_4.2012`) - from option 1
- [Three Year Mission 1: Ancient Civilisation - Weapons!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2013.md) (`STH_expedition_4.2013`) - from option 1
- [Three Year Mission 1: Ancient Civilisation - Nothing](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2014.md) (`STH_expedition_4.2014`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2011.md) (`STH_expedition_4.2011`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Ancient Civilisation](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2011.md) (`STH_expedition_4.2011`) <- **this event**
- depth 1: [Three Year Mission 1: Ancient Civilisation - Research found](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2012.md) (`STH_expedition_4.2012`)
- depth 1: [Three Year Mission 1: Ancient Civilisation - Weapons!](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2013.md) (`STH_expedition_4.2013`)
- depth 1: [Three Year Mission 1: Ancient Civilisation - Nothing](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2014.md) (`STH_expedition_4.2014`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
