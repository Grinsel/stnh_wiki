# Sunblaster Pirates

- **Type:** Event
- **ID:** `country.1042`
- **Listed in:** [Events > country](https://www.stnewhorizons.org/ai/events/groups/country.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1042](https://www.stnewhorizons.org/events.html?namespace=country&selectedEvent=country.1042)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `country` (faction: generic, category: misc, 49 events)
- **Title:** Sunblaster Pirates (text key `country.1042.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `country_events_2.txt`

## Description

The fool needs to be taught a lesson.

Skitskur'r! Weapons!

## Options (1)

1. You will know the military might of the \[Root.GetSpeciesNamePlural\].

## Option 1 of 1: You will know the military might of the \[Root.GetSpeciesNamePlural\].

Button text key: `country.1042.a`

### Effects

- ***Behind the scenes:***
  - **Target "scientist pirates":**
    - **Set Faction Hostility:**
      - Become hostile towards yes

## Triggered By (1)

Events that fire this event:

- [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`) - via option 3 "country.1040.c"

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Wanderlust: In Trouble](https://www.stnewhorizons.org/ai/events/country.1030.md) (`country.1030`)
- depth 1: [`country.1031`](https://www.stnewhorizons.org/ai/events/country.1031.md)
- depth 2: [country.1035.name](https://www.stnewhorizons.org/ai/events/country.1035.md) (`country.1035`)
- depth 3: [country.1040.name](https://www.stnewhorizons.org/ai/events/country.1040.md) (`country.1040`)
- depth 4: [Sunblaster Pirates](https://www.stnewhorizons.org/ai/events/country.1042.md) (`country.1042`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
