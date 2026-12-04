# Incoming Transmission

- **Type:** Event
- **ID:** `colony.58`
- **Listed in:** [Events > colony](https://www.stnewhorizons.org/ai/events/groups/colony.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.58](https://www.stnewhorizons.org/events.html?namespace=colony&selectedEvent=colony.58)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `colony` (faction: generic, category: colony, 16 events)
- **Title:** Incoming Transmission (text key `TRANSMISSION`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `colony_events.txt`

## Description

Surface creatures! Our glorious armies have bested you in battle, and the spoils of your cities are now ours to do with as we please. We have learned much from your machines, and our weapons are now more powerful than ever.

Do not approach this world again!

## Options (1)

1. The nerve.

## Option 1 of 1: The nerve.

Button text key: `colony.58.a`

## Triggered By (1)

Events that fire this event:

- [Defeat on \[From.From.GetName\]!](https://www.stnewhorizons.org/ai/events/colony.57.md) (`colony.57`) - via option 1 "On screen."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Defeat on \[From.From.GetName\]!](https://www.stnewhorizons.org/ai/events/colony.57.md) (`colony.57`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Defeat on \[From.From.GetName\]!](https://www.stnewhorizons.org/ai/events/colony.57.md) (`colony.57`)
- depth 1: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/colony.58.md) (`colony.58`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
