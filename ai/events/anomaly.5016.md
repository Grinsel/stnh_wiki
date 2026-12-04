# The Revolutionary Council

- **Type:** Event
- **ID:** `anomaly.5016`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5016](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** The Revolutionary Council (text key `anomaly.5016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

This is Citizen Fotanga! The people of Baldarak have overthrown the tyrants and oppressors that sought to enslave our species under their rule. A revolutionary council has been established to see our great nation through this transitional phase, while we work diligently to restore freedom to the people.

We wish to thank our comrades in the \[Root.GetName\] for their assistance in making this day come true.

That is all.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"baldarak_revolution_1"*

## Options (1)

1. Perhaps everything will work out for the best.

## Option 1 of 1: Perhaps everything will work out for the best.

Button text key: `anomaly.5016.a`

## Triggered By (1)

Events that fire this event:

- [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5015.md) (`anomaly.5015`) - via option 1 "We shall see what happens next."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5015.md) (`anomaly.5015`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5015.md) (`anomaly.5015`)
- depth 1: [The Revolutionary Council](https://www.stnewhorizons.org/ai/events/anomaly.5016.md) (`anomaly.5016`) <- **this event**

## Flags set by this event

`baldarak_revolution_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
