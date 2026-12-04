# STH_federation_story.1058

- **Type:** Event
- **ID:** `STH_federation_story.1058`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1058](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1058)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"changs_rebellion"* is set
- **FROM:**
  - Leader flag *"changs_rebellion_country_leader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1047](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1046](https://www.stnewhorizons.org/ai/events/STH_federation_story.1046.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (2)

Events this event fires:

- [General Chang defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1046.md) (`STH_federation_story.1046`) - from the event's own effects (not a specific option)
- [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md) <- **this event**
- depth 1: [General Chang defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1046.md) (`STH_federation_story.1046`)
- depth 1: [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`)
- depth 2: [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`)
- depth 2: [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`)
- depth 3: [Historic Agreement between Federation and Klingons](https://www.stnewhorizons.org/ai/events/STH_federation_story.1050.md) (`STH_federation_story.1050`)
- depth 2: [`STH_federation_story.1059`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1059.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
