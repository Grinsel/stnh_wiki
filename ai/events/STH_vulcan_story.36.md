# Monastery on P'Jem

- **Type:** Event
- **ID:** `STH_vulcan_story.36`
- **Listed in:** [Events > STH_vulcan_story](https://www.stnewhorizons.org/ai/events/groups/sth-vulcan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.36](https://www.stnewhorizons.org/events.html?namespace=STH_vulcan_story&selectedEvent=STH_vulcan_story.36)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_vulcan_story` (faction: vulcan, category: story, 70 events)
- **Title:** Monastery on P'Jem (text key `STH_vulcan_story.36.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pJem` ([image](https://www.stnewhorizons.org/pictures/pJem.webp))
- **Source file:** `STH_vulcan_story_events.txt`

## Description

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s attempt to rescue the \[From.GetSpeciesName\] monks has failed. While overpowering several of the attackers seemed easy at first, their reinforcements were quick to fatally subdue to away team.

Worse, they were subsequently able to transport aboard the \[Root.Fleet.GetName\] and fight their way to the ship's warp core. Deploying charges, a single attacker was able to hold off the crew until the rest of the strike team could return to the surface.

Detonating the charges, the ship was obliterated as the warp core was breached.

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"pjem_exposed"* is set

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_vulcan_story.36.a`

### Effects

- ***Behind the scenes:***
  - **The owner:**
    - Remove country flag *"pjem_visit_in_progress"*
  - **The source's source:**
    - Trigger event [STH_vulcan_story.38](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.38.md) after 3 days
- **The fleet:**
  - **Destroy Fleet:**
    - **Target:** this
    - Kill leader: yes

### Triggers events

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.38.md) (`STH_vulcan_story.38`)

## Triggered By (1)

Events that fire this event:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`) - via option 1 "Attempt a rescue."

## Triggers (1)

Events this event fires:

- [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.38.md) (`STH_vulcan_story.38`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.31.md) (`STH_vulcan_story.31`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.32.md) (`STH_vulcan_story.32`)
- depth 1: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.33.md) (`STH_vulcan_story.33`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.34.md) (`STH_vulcan_story.34`)
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.36.md) (`STH_vulcan_story.36`) <- **this event**
- depth 2: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.37.md) (`STH_vulcan_story.37`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.35.md) (`STH_vulcan_story.35`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.38.md) (`STH_vulcan_story.38`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.39.md) (`STH_vulcan_story.39`)
- depth 3: [Monastery on P'Jem](https://www.stnewhorizons.org/ai/events/STH_vulcan_story.40.md) (`STH_vulcan_story.40`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
