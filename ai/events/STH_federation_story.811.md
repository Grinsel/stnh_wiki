# STH_federation_story.811

- **Type:** Event
- **ID:** `STH_federation_story.811`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.811](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.811)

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

- **Not:** Country flag *"discovery_started"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
  - **Not:** Country flag *"mycelial_discovery"* is set
  - Discovery Era: OR Original Series Era: OR Wrath Of Khan Era:
  - Has researched **Advanced Cruiser Blueprints**
- **Then do:**
  - Trigger event [STH_federation_story.700](https://www.stnewhorizons.org/ai/events/STH_federation_story.700.md) after 2 days
  - Set country flag *"discovery_started"*
- **Otherwise:**
  - Trigger event [STH_federation_story.811](https://www.stnewhorizons.org/ai/events/STH_federation_story.811.md) after 360 days (random delay up to 30 days)

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.811`](https://www.stnewhorizons.org/ai/events/STH_federation_story.811.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Desperate Times](https://www.stnewhorizons.org/ai/events/STH_federation_story.700.md) (`STH_federation_story.700`) - from the event's own effects (not a specific option)
- [`STH_federation_story.811`](https://www.stnewhorizons.org/ai/events/STH_federation_story.811.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.701.md) (`STH_federation_story.701`)
- depth 7: [Desperate Times](https://www.stnewhorizons.org/ai/events/STH_federation_story.700.md) (`STH_federation_story.700`)
- depth 8: [`STH_federation_story.811`](https://www.stnewhorizons.org/ai/events/STH_federation_story.811.md) <- **this event**

## Flags set by this event

`discovery_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
