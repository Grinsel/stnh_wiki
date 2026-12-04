# Expeditionary Force Seizes Control

- **Type:** Event
- **ID:** `anomaly.5021`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5021](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.5021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Expeditionary Force Seizes Control (text key `anomaly.5021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `no_video_feed_room` ([image](https://www.stnewhorizons.org/pictures/no_video_feed_room.webp))
- **Source file:** `anomaly_events_2.txt`

## Description

General Paltanak here, speaking from New Baldarak. Operation Gaseous Fury has been a complete success. All primary objectives have been seized, and government control has been restored to all atmospheric sectors.

Aside from a few holdouts, most rebel units have surrendered or been routed. Much obliged for the support, \[Root.Owner.GetSpeciesNamePlural\]. If you'll excuse me, I need to transmit a casualty report to Baldarak.

Paltanak out.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"new_baldarak_occupation_1"*

## Options (1)

1. A well-executed operation.

## Option 1 of 1: A well-executed operation.

Button text key: `anomaly.5021.a`

## Triggered By (1)

Events that fire this event:

- [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5020.md) (`anomaly.5020`) - via option 1 "Now we wait and see what happens next."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5020.md) (`anomaly.5020`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/anomaly.5020.md) (`anomaly.5020`)
- depth 1: [Expeditionary Force Seizes Control](https://www.stnewhorizons.org/ai/events/anomaly.5021.md) (`anomaly.5021`) <- **this event**

## Flags set by this event

`new_baldarak_occupation_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
