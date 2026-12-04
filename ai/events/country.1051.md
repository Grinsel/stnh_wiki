# country.1051.name

- **Type:** Event
- **ID:** `country.1051`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1051](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1051)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** country.1051.name (as shown in the wiki's event list; text key `country.1051.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `country_events_2.txt`

## Description

Greetings, \[Root.GetRulerTitle\].

It seemed entirely reasonable to assume that you would follow, again.

So I did.

## Options (3)

1. What now, Head Researcher?
2. What will you do?
3. Your actions are harebrained and dangerous.

## Option 1 of 3: What now, Head Researcher?

Button text key: `country.1051.a`

### Effects

- **Response text:** I have found the Window, I think. A window, at least. There may be more. Do our true selves lie beyond? Does anything? I must confess that I haven't the faintest idea. I recognize that no one else may very well benefit from whatever knowledge I gain. But to stop here would be utterly irresponsible.
- *Dialog only - no gameplay effects*

## Option 2 of 3: What will you do?

Button text key: `country.1051.b`

### Effects

- **Response text:** I will attempt to pass through the Window, into reality. The light of the real does not solely shine through here, of course. The entire universe is like a vast pane of glass, and we are the minute warps and imperfections in it, given life by the brilliance beyond. This is the Window, because I believe it opens.
- *Dialog only - no gameplay effects*

## Option 3 of 3: Your actions are harebrained and dangerous.

Button text key: `country.1051.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1052](https://www.stnewhorizons.org/ai/events/country.1052.md)

### Triggers events

- [country.1052.name](https://www.stnewhorizons.org/ai/events/country.1052.md) (`country.1052`)

## Triggered By (1)

Events that fire this event:

- [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`) - via option 1 "On screen."

## Triggers (1)

Events this event fires:

- [country.1052.name](https://www.stnewhorizons.org/ai/events/country.1052.md) (`country.1052`) - from option 3

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [country.1050.name](https://www.stnewhorizons.org/ai/events/country.1050.md) (`country.1050`)
- depth 1: [country.1051.name](https://www.stnewhorizons.org/ai/events/country.1051.md) (`country.1051`) <- **this event**
- depth 2: [country.1052.name](https://www.stnewhorizons.org/ai/events/country.1052.md) (`country.1052`)
- depth 3: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1053.md) (`country.1053`)
- depth 4: [Wanderlust: The Window Closes](https://www.stnewhorizons.org/ai/events/country.1055.md) (`country.1055`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
