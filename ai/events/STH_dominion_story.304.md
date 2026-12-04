# \[dominion_recruit.GetName\] has joined the Dominion

- **Type:** Event
- **ID:** `STH_dominion_story.304`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.304](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.304)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** \[dominion_recruit.GetName\] has joined the Dominion (text key `STH_dominion_story.304.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominionWar2` ([image](https://www.stnewhorizons.org/pictures/dominionWar2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

In a shock move \[dominion_recruit.GetName\] has joined the Dominion, which gives the Founders a key foothold into the Alpha Quadrant and access to reinforcements. Many experts believe this is the first step towards a large incursion into the Alpha and Beta Quadrants.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominion_recruit"* is set
  - Remember this as target *"dominion_recruit"*

## Options (1)

1. An interesting development.

## Option 1 of 1: An interesting development.

Button text key: `STH_dominion_story.304.a`

## Triggered By (1)

Events that fire this event:

- [\[quadrant_invasion_gatekeeper.GetName\] joins the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.303.md) (`STH_dominion_story.303`) - via option 1 "Off to war!"

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 11: [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`)
- depth 12: [\[quadrant_invasion_gatekeeper.GetName\] joins the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.303.md) (`STH_dominion_story.303`)
- depth 13: [\[dominion_recruit.GetName\] has joined the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.304.md) (`STH_dominion_story.304`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
