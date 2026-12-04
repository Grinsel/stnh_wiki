# country.1046.name

- **Type:** Event
- **ID:** `country.1046`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1046](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1046)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** country.1046.name (as shown in the wiki's event list; text key `country.1046.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `country_events_2.txt`

## Description

You know I will not, \[Root.GetRulerTitle\].

In fact, having had some time to consider additional possibilities, I believe there is a significant risk I will not be able to return within a reasonable timeframe.

I have taken the liberty of uploading whatever research data I have that may benefit the \[Root.GetSpeciesName\] people to the databases on \[Root.Capital.GetName\]. The data related to the Window stays with me, though. I am starting to think I am not ready; certainly no one else is.

I will be going now.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Gain monthly resources (scaled):**
  - Resource: Physics Research
  - `value = 18`
  - `min = 350`
  - `max = 100000`

## Options (1)

1. Wait--

## Option 1 of 1: Wait--

Button text key: `country.1046.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1047](https://www.stnewhorizons.org/ai/events/country.1047.md)

### Triggers events

- [Wanderlust: The Blinds](https://www.stnewhorizons.org/ai/events/country.1047.md) (`country.1047`)

## Triggered By (2)

Events that fire this event:

- [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`) - via option 2 "You are to return to \[Root.Capital.GetName\] immediately."
- [country.1045.name](https://www.stnewhorizons.org/ai/events/country.1045.md) (`country.1045`) - via option 2 "You are to return to \[Root.Capital.GetName\] immediately."

## Triggers (1)

Events this event fires:

- [Wanderlust: The Blinds](https://www.stnewhorizons.org/ai/events/country.1047.md) (`country.1047`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`)
- depth 3: [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`)
- depth 4: [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`)
- depth 5: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`)
- depth 6: [country.1046.name](https://www.stnewhorizons.org/ai/events/country.1046.md) (`country.1046`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
