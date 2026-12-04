# Truce rejected

- **Type:** Event
- **ID:** `STH_dominion_story.218`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.218](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.218)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Truce rejected (text key `STH_dominion_story.218.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The Dominion have rejected our offer and in a statement by the Vorta representative they state that all ships must return to the Alpha Quadrant immediately and remain on that side of the wormhole. However the Dominion will not restrict themselves from further possibilities within the Alpha and Beta Quadrants and we would be wise to consider joining the mighty and benevolent Dominion.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "the dominion":**
  - Trigger event [STH_dominion_story.219](https://www.stnewhorizons.org/ai/events/STH_dominion_story.219.md) after 2 days

## Options (1)

1. This is an outrage.

## Option 1 of 1: This is an outrage.

Button text key: `STH_dominion_story.218.a`

### Effects

- Apply opinion modifier *"opinion_outraged"* towards Target "the dominion"

## Triggered By (1)

Events that fire this event:

- [Offer for a truce received](https://www.stnewhorizons.org/ai/events/STH_dominion_story.216.md) (`STH_dominion_story.216`) - via option 2 "We will not be bound by such an agreement."

## Triggers (1)

Events this event fires:

- [Truce rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_story.219.md) (`STH_dominion_story.219`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 15.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- depth 12: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- depth 13: [The Dominion behind the attacks](https://www.stnewhorizons.org/ai/events/STH_dominion_story.211.md) (`STH_dominion_story.211`)
- depth 14: [Offer for a truce received](https://www.stnewhorizons.org/ai/events/STH_dominion_story.216.md) (`STH_dominion_story.216`)
- depth 15: [Truce rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_story.218.md) (`STH_dominion_story.218`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
