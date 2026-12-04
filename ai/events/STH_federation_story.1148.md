# STH_federation_story.1148

- **Type:** Event
- **ID:** `STH_federation_story.1148`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1148](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1148)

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

- Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set
- **The source:**
  - Country flag *"tchars_rebellion"* is set
- **FromFromFrom:**
  - Fleet flag *"skorr_rebel_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set OR Country flag *"united_earth"* is set
  - Set country flag *"skorr_jihad_crisis_resolved_forcefully"*
  - Trigger event [STH_federation_story.1149](https://www.stnewhorizons.org/ai/events/STH_federation_story.1149.md) after 7 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"tchars_rebellion"* is set
  - Destroy country: yes

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1149.md) (`STH_federation_story.1149`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_story.1148`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1148.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.1148`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1148.md) <- **this event**
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1149.md) (`STH_federation_story.1149`)

## Flags set by this event

`skorr_jihad_crisis_resolved_forcefully`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
