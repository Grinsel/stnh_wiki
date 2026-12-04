# country.1052.name

- **Type:** Event
- **ID:** `country.1052`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1052](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1052)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** country.1052.name (as shown in the wiki's event list; text key `country.1052.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `country_events_2.txt`

## Description

I truly regret all the trouble I have caused, \[Root.GetRulerTitle\], I do. However, I owe nothing to the \[Root.GetName\], I have paid my dues in full and of this I am sure. You came after me of your own volition, and I am grateful for your help, but I made my intentions clear at the outset.

## Options (2)

1. We will forget about the whole thing, just come home.
2. You will stand trial.

## Option 1 of 2: We will forget about the whole thing, just come home.

Button text key: `country.1052.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1053](https://www.stnewhorizons.org/ai/events/country.1053.md)

### Triggers events

- [Head of Research](https://www.stnewhorizons.org/ai/events/country.1053.md) (`country.1053`)

## Option 2 of 2: You will stand trial.

Button text key: `country.1052.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1053](https://www.stnewhorizons.org/ai/events/country.1053.md)

### Triggers events

- [Head of Research](https://www.stnewhorizons.org/ai/events/country.1053.md) (`country.1053`)

## Triggered By (1)

Events that fire this event:

- [country.1051.name](https://www.stnewhorizons.org/ai/events/country.1051.md) (`country.1051`) - via option 3 "Your actions are harebrained and dangerous."

## Triggers (1)

Events this event fires:

- [Head of Research](https://www.stnewhorizons.org/ai/events/country.1053.md) (`country.1053`) - from option 1, option 2

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`)
- depth 1: [country.1051.name](https://www.stnewhorizons.org/ai/events/country.1051.md) (`country.1051`)
- depth 2: [country.1052.name](https://www.stnewhorizons.org/ai/events/country.1052.md) (`country.1052`) <- **this event**
- depth 3: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1053.md) (`country.1053`)
- depth 4: [Wanderlust: The Window Closes](https://www.stnewhorizons.org/ai/events/country.1055.md) (`country.1055`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
