# Prying \[From.From.GetAdj\] Scientist

- **Type:** Event
- **ID:** `diplomatic.15`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.15](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Prying \[From.From.GetAdj\] Scientist (text key `diplomatic.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:encroaching_research_fleet`
- **Picture:** `GFX_evt_big_landing_ship` ([image](https://www.stnewhorizons.org/pictures/big_landing_ship.webp))
- **Source file:** `diplomatic_events.txt`

## Description

The \[Root.GetName\] tries not to let spiritual concerns stand in the way of our exploration and examination of the mundane, but we know how to pay proper heed to metaphysical insights and traditions in the course of all actions. Scientists from \[From.From.GetName\] appear to be a bit more careless in their pursuit of new astronomic discoveries.

After taking an interest in some of the nearby stars that form constellations crucial to \[Root.GetSpeciesAdj\] mythology, \[encroaching_research_leader.GetName\] has been accused of trying to "disprove" some of the legends surrounding them. While we are confident that the spiritual significance of the constellations can hardly be touched by worldly discoveries, many have objected to the research and tried to persuade \[encroaching_research_leader.GetHimHer\] to leave \[Root.GetAdj\] space.

## Options (2)

1. Suspicion of ill intent is reason enough to bar them from our space.
2. Our faith transcends the material realm. It cannot be harmed.

## Option 1 of 2: Suspicion of ill intent is reason enough to bar them from our space.

Button text key: `diplomatic.15.a`

### Effects

- **Set Closed Borders:**
  - Who: FROMFROM
  - Status: **yes**
- Apply opinion modifier *"encroaching_scientists"* towards FROMFROM
- **FROMFROM:**
  - Trigger event [diplomatic.16](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) after 7 days

### Triggers events

- [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) (`diplomatic.16`)

## Option 2 of 2: Our faith transcends the material realm. It cannot be harmed.

Button text key: `diplomatic.15.b`

**Tooltip:** *\[encroaching_research_leader.GetName\] continues \[encroaching_research_leader.GetHerHis\] research.* (key `diplomatic.15.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **:**
    - +50 Chance
    - **FROMFROM:**
      - Trigger event [diplomatic.17](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) after 60 days

### Triggers events

- [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`)

## Triggered By (1)

Events that fire this event:

- [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) (`diplomatic.16`) - from option 1
- [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`) - from option 2

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.9`](https://www.stnewhorizons.org/ai/events/diplomatic.9.md)
- depth 1: [Researchers Suspect Foreign Ships](https://www.stnewhorizons.org/ai/events/diplomatic.10.md) (`diplomatic.10`)
- depth 1: [\[From.From.GetName\] Suspected of Mapping Genome](https://www.stnewhorizons.org/ai/events/diplomatic.12.md) (`diplomatic.12`)
- depth 1: [Prying \[From.From.GetAdj\] Scientist](https://www.stnewhorizons.org/ai/events/diplomatic.15.md) (`diplomatic.15`) <- **this event**
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.11.md) (`diplomatic.11`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.13.md) (`diplomatic.13`)
- depth 2: [\[From.GetName\] Closes Borders](https://www.stnewhorizons.org/ai/events/diplomatic.16.md) (`diplomatic.16`)
- depth 2: [Heretical Discovery in \[From.GetName\]](https://www.stnewhorizons.org/ai/events/diplomatic.17.md) (`diplomatic.17`)
- depth 3: [\[encroaching_research_leader.GetName\] Publishes Heresy](https://www.stnewhorizons.org/ai/events/diplomatic.18.md) (`diplomatic.18`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
