# Spring Cleaning

- **Type:** Event
- **ID:** `anomaly.5026`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5026](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5026)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Spring Cleaning (text key `anomaly.5026.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

Hello, \[Root.Owner.GetSpeciesNamePlural\]!

Would you be willing to do us a favor? Baldarak's strong gravity well pulls all kinds of trash into our atmosphere, and at a recent council meeting we decided to step up our cleaning efforts. One of our reclamation units came across a discarded cargo pod, and we're wondering if you'd be willing to help us dispose of it. It seems to contain large quantities of various worthless metals.

## Trigger Conditions

The event can only fire if:

- Country flag *"new_baldarak_settled"* is set
- **None of these:**
  - Country flag *"new_baldarak_contact_lost"* is set
  - Country flag *"baldarak_spring_cleaning"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"baldarak_spring_cleaning"*

## Options (1)

1. Yes, we will dispose of these minerals for you...

## Option 1 of 1: Yes, we will dispose of these minerals for you...

Button text key: `anomaly.5026.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Minerals
  - `value = 6`
  - `min = 100`
  - `max = 1000`

## Flags set by this event

`baldarak_spring_cleaning`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
