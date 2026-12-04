# \[From.GetName\] Closes Borders

- **Type:** Event
- **ID:** `diplomatic.13`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.13](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** \[From.GetName\] Closes Borders (text key `diplomatic.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:encroaching_research_fleet`
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `diplomatic_events.txt`

## Description

Your science ships have been reported for suspicious activity in our space. There are rumors that you have been studying our genetic makeup, looking for information which could be used to find weaknesses or manufacture bio-weapons. We cannot expose the \[From.GetSpeciesAdj\] people to such a risk.

## Options (1)

1. Baseless accusations!

## Option 1 of 1: Baseless accusations!

Button text key: `diplomatic.13.a`

## Triggered By (1)

Events that fire this event:

- [\[From.From.GetName\] Suspected of Mapping Genome](https://www.stnewhorizons.org/ai/events/diplomatic.12.md) (`diplomatic.12`) - via option 1 "We cannot risk future enemies gaining this data! Close the borders."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md)
- depth 1: [Researchers Suspect Foreign Ships](https://www.stnewhorizons.org/ai/events/diplomatic.10.md) (`diplomatic.10`)
- depth 1: [\[From.From.GetName\] Suspected of Mapping Genome](https://www.stnewhorizons.org/ai/events/diplomatic.12.md) (`diplomatic.12`)
- depth 1: [Prying \[From.From.GetAdj\] Scientist](https://www.stnewhorizons.org/ai/events/diplomatic.15.md) (`diplomatic.15`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) (`diplomatic.11`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) (`diplomatic.13`) <- **this event**
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) (`diplomatic.16`)
- depth 2: [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`)
- depth 3: [\[encroaching_research_leader.GetName\] Publishes Heresy](https://www.stnewhorizons.org/ai/events/diplomatic.18.md) (`diplomatic.18`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
