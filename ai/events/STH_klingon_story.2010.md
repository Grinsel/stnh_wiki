# STH_klingon_story.2010

- **Type:** Event
- **ID:** `STH_klingon_story.2010`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2010](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.2010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_klingon_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Global flag *"khitomer_talshiar_destroyed"* is set
- The source exists
- **Any one of:**
  - **FromFromFrom:**
    - Fleet flag *"rogue_talshiar_fleet"* is set
  - **The source:**
    - Country flag *"rogue_talshiar_agents"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_klingon_story.2010 - test"*
- Set global flag *"khitomer_talshiar_destroyed"*
- **Target "klingon empire":**
  - Trigger event [STH_klingon_story.2015](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2015.md)
- **The source:**
  - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2015.md) (`STH_klingon_story.2015`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_klingon_story.2010`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2010.md) <- **this event**
- depth 1: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2015.md) (`STH_klingon_story.2015`)
- depth 2: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2016.md) (`STH_klingon_story.2016`)
- depth 2: [Khitomer defended](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2017.md) (`STH_klingon_story.2017`)
- depth 3: [Send a team to Khitomer](https://www.stnewhorizons.org/ai/events/STH_klingon_story.2018.md) (`STH_klingon_story.2018`)

## Flags set by this event

`khitomer_talshiar_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
