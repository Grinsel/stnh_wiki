# country.1010.name

- **Type:** Event
- **ID:** `country.1010`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1010](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** country.1010.name (as shown in the wiki's event list; text key `country.1010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `country_events_2.txt`

## Description

Greetings and salutations, \[Root.GetRulerTitle\].

I take it this is not a social call?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"scientist_probed"*

## Options (3)

1. What is the meaning of this?
2. We can assign ships to escort you home.
3. You will return to the capital at once.

## Option 1 of 3: What is the meaning of this?

Button text key: `country.1010.a`

### Effects

- **Response text:** I take it you are referring to my disappearance from \[Root.GetName\] space. I needed some time away, is all. Well. Rather, I am looking for the Window. And the Window is certainly not there. It is not here either. I must continue my search. I will not be bringing these drones I found, though.
- *Dialog only - no gameplay effects*

## Option 2 of 3: We can assign ships to escort you home.

Button text key: `country.1010.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1011](https://www.stnewhorizons.org/ai/events/country.1011.md)

### Triggers events

- [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1011.md) (`country.1011`)

## Option 3 of 3: You will return to the capital at once.

Button text key: `country.1010.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1012](https://www.stnewhorizons.org/ai/events/country.1012.md)

### Triggers events

- [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1012.md) (`country.1012`)

## Triggered By (1)

Events that fire this event:

- [Wanderlust: A Glimpse](https://www.stnewhorizons.org/ai/events/country.1005.md) (`country.1005`) - via option 1 "Open comms."

## Triggers (2)

Events this event fires:

- [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1011.md) (`country.1011`) - from option 2
- [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1012.md) (`country.1012`) - from option 3

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Wanderlust: A Glimpse](https://www.stnewhorizons.org/ai/events/country.1005.md) (`country.1005`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Wanderlust: A Glimpse](https://www.stnewhorizons.org/ai/events/country.1005.md) (`country.1005`)
- depth 1: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1010.md) (`country.1010`) <- **this event**
- depth 2: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1011.md) (`country.1011`)
- depth 2: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1012.md) (`country.1012`)
- depth 3: [Wanderlust: The Drones](https://www.stnewhorizons.org/ai/events/country.1015.md) (`country.1015`)

## Flags set by this event

`scientist_probed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
