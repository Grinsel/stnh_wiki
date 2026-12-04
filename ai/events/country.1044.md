# Head of Research

- **Type:** Event
- **ID:** `country.1044`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1044](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1044)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Head of Research (text key `country.1044.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `ethic_spaceship_room` ([image](https://www.stnewhorizons.org/pictures/ethic_spaceship_room.webp))
- **Source file:** `country_events_2.txt`

## Description

I couldn't help but catch bits and pieces of that conversation - they were broadcasting on an open channel, after all.

I gather the transaction went smoothly.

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

## Triggered By (1)

Events that fire this event:

- [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`) - via option 1 "Pray that we do not meet again, degenerates.", option 2 "All things are fleeting, material wealth especially so.", option 3 "Money talks. Sometimes you have to raise your voice.", option 4 "Please leave."

## Triggers (1)

Events this event fires:

- [country.1046.name](https://www.stnewhorizons.org/ai/events/country.1046.md) (`country.1046`) - from option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`)
- depth 3: [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`)
- depth 4: [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`)
- depth 5: [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
