# Review Incursion Policy

- **Type:** Event
- **ID:** `STH_dominion_story.202`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.202](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.202)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Review Incursion Policy (text key `STH_dominion_story.202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominion_ship` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

It is time to review our policy on the continued incursions into the Gamma Quadrant, we can target the vessels using the Idran anomaly or we can invest in other efforts, the decision is yours wise Founder.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set

## Options (2)

1. Continue the tactic.
2. Cancel the policy.

## Option 1 of 2: Continue the tactic.

Button text key: `STH_dominion_story.202.a`

### Shows if

The option is only shown if:

- Global flag *"sth_gamma_quadrant_1"* is set

### Effects

- Remove global flag *"sth_gamma_quadrant_1"*

## Option 2 of 2: Cancel the policy.

Button text key: `STH_dominion_story.202.b`

### Shows if

The option is only shown if:

- **Not:** Global flag *"sth_gamma_quadrant_1"* is set

### Effects

- Set global flag *"sth_gamma_quadrant_1"*
- Remove country flag *"wormhole_target_set"*

### Flags set

`sth_gamma_quadrant_1`

## Triggered By (1)

Events that fire this event:

- [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`) - via option 1 "Target the vessels.", option 3 "They pose no threat to the Dominion."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md)
- depth 1: [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`)
- depth 2: [Review Incursion Policy](https://www.stnewhorizons.org/ai/events/STH_dominion_story.202.md) (`STH_dominion_story.202`) <- **this event**

## Flags set by this event

`sth_gamma_quadrant_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
