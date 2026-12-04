# Sunblaster Pirates

- **Type:** Event
- **ID:** `country.1041`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1041](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1041)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Sunblaster Pirates (text key `country.1041.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `country_events_2.txt`

## Description

150 Energy Credits? Hardly a drop in the domesti-beast's piss-bucket, ugly. But...

Bah, the filthy ghost-ship has been more trouble than it's worth anyway.

Skitskur'r! We out!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
  - Remember this as target *"scientist_portrait"*

## Options (4)

1. Pray that we do not meet again, degenerates.
2. All things are fleeting, material wealth especially so.
3. Money talks. Sometimes you have to raise your voice.
4. Please leave.

## Option 1 of 4: Pray that we do not meet again, degenerates.

Button text key: `country.1041.a`

### Shows if

The option is only shown if:

- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1044](https://www.stnewhorizons.org/ai/events/country.1044.md)

### Triggers events

- [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`)

## Option 2 of 4: All things are fleeting, material wealth especially so.

Button text key: `country.1041.b`

### Shows if

The option is only shown if:

- Has **Fanatic Spiritualist** ethic OR Has **Spiritualist** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1044](https://www.stnewhorizons.org/ai/events/country.1044.md)

### Triggers events

- [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`)

## Option 3 of 4: Money talks. Sometimes you have to raise your voice.

Button text key: `country.1041.c`

### Shows if

The option is only shown if:

- Has **Fanatic Materialist** ethic OR Has **Materialist** ethic

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1044](https://www.stnewhorizons.org/ai/events/country.1044.md)

### Triggers events

- [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`)

## Option 4 of 4: Please leave.

Button text key: `country.1041.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [country.1044](https://www.stnewhorizons.org/ai/events/country.1044.md)

### Triggers events

- [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`)

## Triggered By (1)

Events that fire this event:

- [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`) - via option 2 "country.1040.b"

## Triggers (1)

Events this event fires:

- [Head of Research](https://www.stnewhorizons.org/ai/events/country.1044.md) (`country.1044`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`)
- depth 3: [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`)
- depth 4: [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1041.md) (`country.1041`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
