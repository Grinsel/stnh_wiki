# Baldarak Public Announcement

- **Type:** Event
- **ID:** `anomaly.5024`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5024](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5024)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Baldarak Public Announcement (text key `anomaly.5017.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

Colonel Rapzak reporting, acting military governor of New Baldarak. I must regretfully inform the galactic community of the demise of my predecessor, General Paltanak. After being lured into a dastardly ambush by rebel forces, the General gave his life in the finest tradition of the service.

A state funeral with full honors will be held at the successful conclusion of our current offensive against the rebel strongholds.

Rapzak out.

## Trigger Conditions

The event can only fire if:

- Country flag *"new_baldarak_occupation_3"* is set
- **Not:** Country flag *"new_baldarak_occupation_4"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"new_baldarak_occupation_4"*

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

## Flags set by this event

`new_baldarak_occupation_4`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
