# \[encroaching_research_leader.GetName\] Publishes Heresy

- **Type:** Event
- **ID:** `diplomatic.18`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.18](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** \[encroaching_research_leader.GetName\] Publishes Heresy (text key `diplomatic.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:encroaching_research_fleet`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `diplomatic_events.txt`

## Description

Despite our trust in the best intentions of the \[From.GetName\] researcher who has been studying our ancient constellations, \[encroaching_research_leader.GetSheHe\] \[encroaching_research_leader.GetHasHave\] managed to upset our people by re-evaluating the stars' age and arguing that the development of their brightness and visibility conflicts with our legends about the constellations.

The people who originally objected to the project are arguing that this was done deliberately out of malice by the scientist after they requested an end to the studies. The \[From.GetAdj\] government has decided to gloss over the issue and refused to take action to prevent the anger and pain the report is likely to cause among our people.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Apply modifier **"Cultural Identity Wounded"** for 1800 days

## Options (1)

1. We should never have trusted them to respect us.

## Option 1 of 1: We should never have trusted them to respect us.

Button text key: `diplomatic.18.a`

## Triggered By (1)

Events that fire this event:

- [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`) - via option 2 "Things like these happen in the course of research."

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md)
- depth 1: [Researchers Suspect Foreign Ships](https://www.stnewhorizons.org/ai/events/diplomatic.10.md) (`diplomatic.10`)
- depth 1: [\[From.From.GetName\] Suspected of Mapping Genome](https://www.stnewhorizons.org/ai/events/diplomatic.12.md) (`diplomatic.12`)
- depth 1: [Prying \[From.From.GetAdj\] Scientist](https://www.stnewhorizons.org/ai/events/diplomatic.15.md) (`diplomatic.15`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) (`diplomatic.11`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) (`diplomatic.13`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) (`diplomatic.16`)
- depth 2: [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`)
- depth 3: [\[encroaching_research_leader.GetName\] Publishes Heresy](https://www.stnewhorizons.org/ai/events/diplomatic.18.md) (`diplomatic.18`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
