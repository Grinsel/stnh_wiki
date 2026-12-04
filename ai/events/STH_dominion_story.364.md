# The Dogs of War

- **Type:** Event
- **ID:** `STH_dominion_story.364`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.364](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.364)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Dogs of War (text key `STH_dominion_story.364.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaDominion2` ([image](https://www.stnewhorizons.org/pictures/cardassiaDominion2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our Vorta strategists have once again recommended further takeover of Cardassian owned space, we should also look at restricting their access to our military planning sessions in favour of other members.

We should also look at redistributing their resources towards the Vorta and Jem'Hadar. This is likely to cause some unrest, but they have shown no signs of resisting our control.

## Description variant 2 of 2

The Cardassians continue to resist our overlordship, had we not been at war these continued acts of insubordination would have been dealt with by our Jem'Hadar forces. Our continued appeasement of these fools will end in their destruction.

## Options (1)

1. Make the demand.

## Option 1 of 1: Make the demand.

Button text key: `STH_dominion_story.364.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
    - Is at war
  - Trigger event [STH_dominion_story.365](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) after 1 days

### Triggers events

- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`)

## Triggered By (1)

Events that fire this event:

- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.363.md) (`STH_dominion_story.363`) - via option 1 "We ... we will obey the will of the Founders.", option 2 "Hands off our territory."

## Triggers (1)

Events this event fires:

- [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`) - from option 1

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
- depth 10: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- depth 11: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`)
- depth 12: [Alpha Quadrant Expansion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.360.md) (`STH_dominion_story.360`)
- depth 13: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.361.md) (`STH_dominion_story.361`)
- depth 14: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`)
- depth 15: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.364.md) (`STH_dominion_story.364`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
