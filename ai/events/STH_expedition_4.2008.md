# Three Year Mission 1: Planet Survey

- **Type:** Event
- **ID:** `STH_expedition_4.2008`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2008](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.2008)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Three Year Mission 1: Planet Survey (text key `STH_expedition.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theAndroid1` ([image](https://www.stnewhorizons.org/pictures/theAndroid1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

\[sth_expedition_leader_1.GetName\] has identified a rare planet on long range scans that could use a closer look.

Our scientists recommend an in depth survey of the planet to see what mysteries that can be uncovered.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **40:**
    - **Randomly choose one of:**
      - **33:**
        - Set country flag *"STH_expedition_hero1_year_1"* (10 days)
      - **33:**
        - Set country flag *"STH_expedition_hero1_year_2"* (10 days)
      - **33:**
        - Set country flag *"STH_expedition_hero1_year_3"* (10 days)
    - Trigger event [STH_expedition_4.2009](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2009.md) after 3 days
  - **60:**
    - Trigger event [STH_expedition_4.2010](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2010.md) after 3 days

## Options (1)

1. Begin the survey.

## Option 1 of 1: Begin the survey.

Button text key: `STH_expedition.8.a`

## Triggers (2)

Events this event fires:

- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2009.md) (`STH_expedition_4.2009`) - from the event's own effects (not a specific option)
- [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2010.md) (`STH_expedition_4.2010`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2008.md) (`STH_expedition_4.2008`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2008.md) (`STH_expedition_4.2008`) <- **this event**
- depth 1: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2009.md) (`STH_expedition_4.2009`)
- depth 1: [Three Year Mission 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.2010.md) (`STH_expedition_4.2010`)

## Flags set by this event

`STH_expedition_hero1_year_1`, `STH_expedition_hero1_year_2`, `STH_expedition_hero1_year_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
