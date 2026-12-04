# country.1045.name

- **Type:** Event
- **ID:** `country.1045`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1045](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1045)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** country.1045.name (as shown in the wiki's event list; text key `country.1045.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `country_events_2.txt`

## Description

I see you made short work of the pirates, \[Root.GetRulerTitle\].

As a scientist, I abhor violence... But recognize that it may have been necessary in this case. I strongly suspect I would have been treated less than kindly at the hands of those pirates.

## Trigger Conditions

The event can only fire if:

- Country flag *"scientist_pirated"* is set

## Options (2)

1. Indeed. Now, speak.
2. You are to return to \[Root.Capital.GetName\] immediately.

## Option 1 of 2: Indeed. Now, speak.

Button text key: `country.1045.a`

### Effects

- **Response text:** Oh yes, of course. There is... I will not bore you with the details \[Root.GetRulerTitle\], but there is this idea, if you will, that nothing is real. Or that what we think is real is not, that it is less real, less so than something else. That this, this is all - I, you yourself \[Root.GetRulerTitle\], the very laws of nature we consider absolute - nothing but tricks of the light. The universe as a reflection, hologram, or prism, simply breaking the brilliant rays of the truly real. See? The light has to come from somewhere. Through the Window.
- *Dialog only - no gameplay effects*

## Option 2 of 2: You are to return to \[Root.Capital.GetName\] immediately.

Button text key: `country.1045.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1046](https://www.stnewhorizons.org/ai/events/country.1046.md)

### Triggers events

- [country.1046.name](https://www.stnewhorizons.org/ai/events/country.1046.md) (`country.1046`)

## Triggered By (2)

Events that fire this event:

- [`country.1043`](https://www.stnewhorizons.org/ai/events/country.1043.md) - via its own effects (not a specific option)
- [Wanderlust: Pirates Destroyed](https://www.stnewhorizons.org/ai/events/country.1061.md) (`country.1061`) - via option 1 "OK"

## Triggers (1)

Events this event fires:

- [country.1046.name](https://www.stnewhorizons.org/ai/events/country.1046.md) (`country.1046`) - from option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`)
- depth 3: [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`)
- depth 4: [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`)
- depth 5: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`)
- depth 6: [country.1046.name](https://www.stnewhorizons.org/ai/events/country.1046.md) (`country.1046`)
- depth 7: [country.1045.name](https://www.stnewhorizons.org/ai/events/country.1045.md) (`country.1045`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
