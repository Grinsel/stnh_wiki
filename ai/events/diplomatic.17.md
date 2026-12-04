# Heretical Discovery in \[From.GetName\]

- **Type:** Event
- **ID:** `diplomatic.17`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.17](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Heretical Discovery in \[From.GetName\] (text key `diplomatic.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:encroaching_research_fleet`
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `diplomatic_events.txt`

## Description

Conducting research in foreign-controlled space requires tact, something we sometimes overlook in recruiting our scientists. This became apparent when \[encroaching_research_leader.GetName\] recently ran into trouble studying some of the stars in sacred \[From.GetAdj\] constellations. Locals objected to a clinical examination of the subject and hassled \[encroaching_research_leader.GetHimHer\] until \[From.GetRulerTitle\] \[From.GetRulerName\] made a statement sanctioning the research.

\[encroaching_research_leader.GetName\], apparently spiteful over the protest, appears to have taken the time to actually find material suggesting that some of the \[From.GetAdj\] legends surrounding the stars may be wildly inconsistent with their real age and development. This is likely to cause further outrage if published.

## Options (2)

1. \[encroaching_research_leader.GetIsAreCap\] \[encroaching_research_leader.GetSheHe\] deliberately trying to cause a scandal? Fire \[encroaching_research_leader.GetHimHer\].
2. Things like these happen in the course of research.

## Option 1 of 2: \[encroaching_research_leader.GetIsAreCap\] \[encroaching_research_leader.GetSheHe\] deliberately trying to cause a scandal? Fire \[encroaching_research_leader.GetHimHer\].

Button text key: `diplomatic.17.a`

### Effects

- **Target "encroaching research fleet":**
  - **The leader:**
    - Exile leader as: heretical_scientist

## Option 2 of 2: Things like these happen in the course of research.

Button text key: `diplomatic.17.b`

### Effects

- **FROM:**
  - Apply opinion modifier *"opinion_heretical_research"* towards ROOT
  - Trigger event [diplomatic.18](https://www.stnewhorizons.org/ai/events/diplomatic.18.md)

### Triggers events

- [\[encroaching_research_leader.GetName\] Publishes Heresy](https://www.stnewhorizons.org/ai/events/diplomatic.18.md) (`diplomatic.18`)

## Triggered By (1)

Events that fire this event:

- [Prying \[From.From.GetAdj\] Scientist](https://www.stnewhorizons.org/ai/events/diplomatic.15.md) (`diplomatic.15`) - via option 2 "Our faith transcends the material realm. It cannot be harmed."

## Triggers (1)

Events this event fires:

- [\[encroaching_research_leader.GetName\] Publishes Heresy](https://www.stnewhorizons.org/ai/events/diplomatic.18.md) (`diplomatic.18`) - from option 2

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md)
- depth 1: [Researchers Suspect Foreign Ships](https://www.stnewhorizons.org/ai/events/diplomatic.10.md) (`diplomatic.10`)
- depth 1: [\[From.From.GetName\] Suspected of Mapping Genome](https://www.stnewhorizons.org/ai/events/diplomatic.12.md) (`diplomatic.12`)
- depth 1: [Prying \[From.From.GetAdj\] Scientist](https://www.stnewhorizons.org/ai/events/diplomatic.15.md) (`diplomatic.15`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) (`diplomatic.11`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) (`diplomatic.13`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) (`diplomatic.16`)
- depth 2: [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`) <- **this event**
- depth 3: [\[encroaching_research_leader.GetName\] Publishes Heresy](https://www.stnewhorizons.org/ai/events/diplomatic.18.md) (`diplomatic.18`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
