# Numerous ships missing or damaged in the Gamma Quadrant

- **Type:** Event
- **ID:** `STH_dominion_story.210`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.210](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.210)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Numerous ships missing or damaged in the Gamma Quadrant (text key `STH_dominion_story.210.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Since making our first trip through the wormhole discovered in the Bajoran system we have been attacked numerous times by an unknown foe including the destruction of one of our ships with the loss of all crew onboard. This attacker knows the territory and must be looking to ward us off further exploration within the Gamma Quadrant. We have sufficient evidence from the attacks to begin to piece together the clues and understand who is targeting our ships.

**Condition** (this text is used if):

- Country flag *"dom_target_destroyed"* is set

## Description variant 2 of 2

Since making our first trip through the wormhole discovered in the Bajoran system we have been attacked numerous times by an unknown foe. One that knows the territory and is looking to ward us off further exploration within the Gamma Quadrant. We have sufficient evidence from the attacks to begin to piece together the clues and understand who is targeting our ships.

**Condition** (this text is used if):

- **Not:** Country flag *"dom_target_destroyed"* is set

## Options (1)

1. Launch the investigation.

## Option 1 of 1: Launch the investigation.

Button text key: `STH_dominion_story.210.a`

### Effects

- **Enable special project:**
  - Name: Investigate attacks against our fleets
  - Owner: Root
  - Location: Root.Capital Scope

## Triggered By (3)

Events that fire this event:

- [Vessel damaged whilst in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.204.md) (`STH_dominion_story.204`) - via option 2 "We must investigate further."
- [Vessel damaged whilst in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.206.md) (`STH_dominion_story.206`) - via option 2 "We must uncover the source of these attacks."
- [Vessel destroyed whilst on patrol in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.208.md) (`STH_dominion_story.208`) - via option 1 "We cannot let these attacks continue."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md)
- depth 1: [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`)
- depth 2: [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`)
- depth 3: [`STH_dominion_story.203`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.203.md)
- depth 4: [Vessel damaged whilst in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.204.md) (`STH_dominion_story.204`)
- depth 5: [Numerous ships missing or damaged in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.210.md) (`STH_dominion_story.210`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
