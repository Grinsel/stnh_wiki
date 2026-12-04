# country.1040.name

- **Type:** Event
- **ID:** `country.1040`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1040](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** country.1040.name (as shown in the wiki's event list; text key `country.1040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `country_events_2.txt`

## Description

Get lost! We found the rotten ghost-ship first.

Once we figure out how to see it proper-like, it's as good as boarded. And ours. Not yours. And its captain dead.

## Options (4)

1. `country.1040.a`
2. `country.1040.b`
3. `country.1040.c`
4. `country.1040.d`

An option name shown in code is the localisation key of the button text; that key has no text in the game's localisation files.

## Option 1 of 4: `country.1040.a`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

### Effects

- **Response text:** Big words from someone so ugly. This isn't our first rodeo, bucko.
- *Dialog only - no gameplay effects*

## Option 2 of 4: `country.1040.b`

### Shows if

The option is only shown if:

- Has Energy Credits: Amount: at least 150
- Has **Fanatic Pacifist** ethic OR Has **Pacifist** ethic OR Has **Fanatic Materialist** ethic OR Has **Materialist** ethic

### Effects

- Gain Energy Credits -150
- ***Behind the scenes:***
  - Trigger event [country.1041](https://www.stnewhorizons.org/ai/events/country.1041.md)

### Triggers events

- [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`)

## Option 3 of 4: `country.1040.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1042](https://www.stnewhorizons.org/ai/events/country.1042.md)

### Triggers events

- [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1042.md) (`country.1042`)

## Option 4 of 4: `country.1040.d`

### Effects

- **Response text:** Empty threats! You are a long way from home, ugly. The Sunblaster Pirates own these stars.
- *Dialog only - no gameplay effects*

## Triggered By (1)

Events that fire this event:

- [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`) - via option 3 "We will try to get you out of this mess."

## Triggers (2)

Events this event fires:

- [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`) - from option 2
- [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1042.md) (`country.1042`) - from option 3

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`)
- depth 3: [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
