# country.1010.name

- **Type:** Event
- **ID:** `country.1012`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1012](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1012)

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

I think not, this is but the beginning. Duty calls, for science, and so on.

But please, as a token of my goodwill, take these drones. A donation to the \[Root.GetName\]. I found them drifting on the outskirts of this system, and only after extensive repairs did I realize that they are utterly unfit to function as research probes.

## Options (1)

1. This conversation is over.

## Option 1 of 1: This conversation is over.

Button text key: `country.1010.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1015](https://www.stnewhorizons.org/ai/events/country.1015.md)

### Triggers events

- [Wanderlust: The Drones](https://www.stnewhorizons.org/ai/events/country.1015.md) (`country.1015`)

## Triggered By (1)

Events that fire this event:

- [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1010.md) (`country.1010`) - via option 3 "You will return to the capital at once."

## Triggers (1)

Events this event fires:

- [Wanderlust: The Drones](https://www.stnewhorizons.org/ai/events/country.1015.md) (`country.1015`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Wanderlust: A Glimpse](https://www.stnewhorizons.org/ai/events/country.1005.md) (`country.1005`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Wanderlust: A Glimpse](https://www.stnewhorizons.org/ai/events/country.1005.md) (`country.1005`)
- depth 1: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1010.md) (`country.1010`)
- depth 2: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1011.md) (`country.1011`)
- depth 2: [country.1010.name](https://www.stnewhorizons.org/ai/events/country.1012.md) (`country.1012`) <- **this event**
- depth 3: [Wanderlust: The Drones](https://www.stnewhorizons.org/ai/events/country.1015.md) (`country.1015`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
