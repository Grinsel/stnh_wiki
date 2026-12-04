# \[From.GetName\] Closes Borders

- **Type:** Event
- **ID:** `diplomatic.11`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.11](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** \[From.GetName\] Closes Borders (text key `diplomatic.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:encroaching_research_fleet`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `diplomatic_events.txt`

## Description

The presence of your science ships in \[From.GetAdj\] space have caused us to doubt your motives. Our researchers believe that your scientists were not conducting, but stealing research. To keep valued trade secrets safe, we must bar you from our space.

## Options (1)

1. Truly a troubling time when scientists don't trust each other.

## Option 1 of 1: Truly a troubling time when scientists don't trust each other.

Button text key: `diplomatic.11.a`

## Triggered By (1)

Events that fire this event:

- [Researchers Suspect Foreign Ships](https://www.stnewhorizons.org/ai/events/diplomatic.10.md) (`diplomatic.10`) - via option 1 "Our scientists must feel safe from observation. Close the borders."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md)
- depth 1: [Researchers Suspect Foreign Ships](https://www.stnewhorizons.org/ai/events/diplomatic.10.md) (`diplomatic.10`)
- depth 1: [\[From.From.GetName\] Suspected of Mapping Genome](https://www.stnewhorizons.org/ai/events/diplomatic.12.md) (`diplomatic.12`)
- depth 1: [Prying \[From.From.GetAdj\] Scientist](https://www.stnewhorizons.org/ai/events/diplomatic.15.md) (`diplomatic.15`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) (`diplomatic.11`) <- **this event**
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) (`diplomatic.13`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) (`diplomatic.16`)
- depth 2: [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`)
- depth 3: [\[encroaching_research_leader.GetName\] Publishes Heresy](https://www.stnewhorizons.org/ai/events/diplomatic.18.md) (`diplomatic.18`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
