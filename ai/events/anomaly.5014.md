# Baldarak Responds

- **Type:** Event
- **ID:** `anomaly.5014`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5014](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5014)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Baldarak Responds (text key `anomaly.5014.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

I speak on behalf of the lawful Dathnak government on Baldarak.

We have received a manifesto from the group that seized control of New Baldarak, and boy, what a bunch of hogwash! These brigands and anarchists are a terrible embarrassment to us, \[Root.Owner.GetSpeciesName\]. Will you help us stomp out their little "revolution" before it spreads here and someone actually gets hurt?

General Paltanak has prepared an expeditionary force to retake the colony, but we'll need your help transporting it there.

## Options (2)

1. We shall help you.
2. You need to solve your own problems.

## Option 1 of 2: We shall help you.

Button text key: `anomaly.5014.a`

### Effects

- **Response text:** We knew we could count on you, \[Root.Owner.GetSpeciesName\]! These rebels won't know what hit them!
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: New Baldarak
  - **Enable special project:**
    - Name: Land Expeditionary Force
    - Location: This
    - Owner: Root

## Option 2 of 2: You need to solve your own problems.

Button text key: `anomaly.5014.b`

### Effects

- **Response text:** You'll be sorry once this rebellion spreads to your colonies, \[Root.Owner.GetSpeciesName\]! Don't think it won't!

## Triggered By (1)

Events that fire this event:

- [Revolutionary Front](https://www.stnewhorizons.org/ai/events/anomaly.5013.md) (`anomaly.5013`) - via option 3 "We are not getting involved in your internal dispute."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5012.md) (`anomaly.5012`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5012.md) (`anomaly.5012`)
- depth 1: [Revolutionary Front](https://www.stnewhorizons.org/ai/events/anomaly.5013.md) (`anomaly.5013`)
- depth 2: [Baldarak Responds](https://www.stnewhorizons.org/ai/events/anomaly.5014.md) (`anomaly.5014`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
