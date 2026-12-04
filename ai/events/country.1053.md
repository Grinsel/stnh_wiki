# Head of Research

- **Type:** Event
- **ID:** `country.1053`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1053](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1053)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Head of Research (text key `country.1053.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `country_events_2.txt`

## Description

The Window opens, \[Root.GetRulerTitle\].

Goodbye.

## Options (1)

1. Head Researcher?

## Option 1 of 1: Head Researcher?

Button text key: `country.1053.a`

### Effects

- ***Behind the scenes:***
  - **Target "wandering ship":**
    - Set Disabled: **no**
    - Trigger event [country.1055](https://www.stnewhorizons.org/ai/events/country.1055.md) after 4 days

### Triggers events

- [Wanderlust: The Window Closes](https://www.stnewhorizons.org/ai/events/country.1055.md) (`country.1055`)

## Triggered By (1)

Events that fire this event:

- [country.1052.name](https://www.stnewhorizons.org/ai/events/country.1052.md) (`country.1052`) - via option 1 "We will forget about the whole thing, just come home.", option 2 "You will stand trial."

## Triggers (1)

Events this event fires:

- [Wanderlust: The Window Closes](https://www.stnewhorizons.org/ai/events/country.1055.md) (`country.1055`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`)
- depth 1: [country.1051.name](https://www.stnewhorizons.org/ai/events/country.1051.md) (`country.1051`)
- depth 2: [country.1052.name](https://www.stnewhorizons.org/ai/events/country.1052.md) (`country.1052`)
- depth 3: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1053.md) (`country.1053`) <- **this event**
- depth 4: [Wanderlust: The Window Closes](https://www.stnewhorizons.org/ai/events/country.1055.md) (`country.1055`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
