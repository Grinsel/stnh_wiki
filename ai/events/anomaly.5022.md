# New Baldarak Announcement

- **Type:** Event
- **ID:** `anomaly.5022`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5022](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** New Baldarak Announcement (text key `anomaly.5022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

General Paltanak here, acting military governor of New Baldarak. I am pleased to announce the end of major combat operations in sector 47-G. At least 512 insurgents have been confirmed killed since the operation began two cycles ago, while our own losses have been minimal.

Extra commendations to all forces involved for keeping civilian casualties at an acceptable level.

Paltanak out.

## Trigger Conditions

The event can only fire if:

- Country flag *"new_baldarak_occupation_1"* is set
- **Not:** Country flag *"new_baldarak_occupation_2"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"new_baldarak_occupation_2"*

## Options (2)

1. Interesting.
2. Enough. Block all future transmissions from these creatures.

## Option 1 of 2: Interesting.

Button text key: `INTERESTING`

## Option 2 of 2: Enough. Block all future transmissions from these creatures.

Button text key: `anomaly.5017.b`

## Flags set by this event

`new_baldarak_occupation_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
