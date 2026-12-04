# Favour the bold

- **Type:** Event
- **ID:** `STH_dominion_story.310`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.310](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.310)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Favour the bold (text key `STH_dominion_story.310.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominionWar1` ([image](https://www.stnewhorizons.org/pictures/dominionWar1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The standoff between the forces from the Gamma Quadrant and their Cardassian allies has come to an end with a declaration of War. The Dominion want control over all races across the quadrant and will not stop until that goal has been achieved. We must stand firm and hold back the tide, whilst our diplomats work in the background to drum up support from other empires on our side of the wormhole.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"the_dominion"* is set

## Options (1)

1. Battle stations.

## Option 1 of 1: Battle stations.

Button text key: `STH_dominion_story.310.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_dominion_story.312](https://www.stnewhorizons.org/ai/events/STH_dominion_story.312.md) after 360 days (random delay up to 10 days)

### Triggers events

- [Rocks and Shoals](https://www.stnewhorizons.org/ai/events/STH_dominion_story.312.md) (`STH_dominion_story.312`)

## Triggered By (1)

Events that fire this event:

- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Rocks and Shoals](https://www.stnewhorizons.org/ai/events/STH_dominion_story.312.md) (`STH_dominion_story.312`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- depth 11: [Favour the bold](https://www.stnewhorizons.org/ai/events/STH_dominion_story.310.md) (`STH_dominion_story.310`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
