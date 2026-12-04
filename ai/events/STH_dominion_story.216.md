# Offer for a truce received

- **Type:** Event
- **ID:** `STH_dominion_story.216`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.216](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.216)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Offer for a truce received (text key `STH_dominion_story.216.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_heroDiplomacy1` ([image](https://www.stnewhorizons.org/pictures/heroDiplomacy1.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Our efforts to keep the Alpha Quadrant races out of our territories and potential expansion sectors of the Dominion has been successful. We have received a message offering a truce, the \[dominionTarget.owner.GetName\] will no longer travel beyond the anomaly they call the Bajoran Wormhole and we will not venture into the Alpha Quadrant. Breaching this agreement will be seen as an act of hostility.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set

## Options (2)

1. Understood.
2. We will not be bound by such an agreement.

## Option 1 of 2: Understood.

Button text key: `STH_dominion_story.215.a`

### Effects

- Set country flag *"wormhole_truce_2"* (1800 days)
- **Remove Opinion Modifier:**
  - Who: Event Target:DominionTarget
  - Modifier: Insulted
- **Target "dominionTarget":**
  - Trigger event [STH_dominion_story.217](https://www.stnewhorizons.org/ai/events/STH_dominion_story.217.md) after 3 days

### Triggers events

- [Truce accepted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.217.md) (`STH_dominion_story.217`)

### Flags set

`wormhole_truce_2`

## Option 2 of 2: We will not be bound by such an agreement.

Button text key: `STH_dominion_story.216.a`

### Effects

- Apply opinion modifier *"opinion_concerned"* towards Target "dominionTarget"
- **Target "dominionTarget":**
  - Trigger event [STH_dominion_story.218](https://www.stnewhorizons.org/ai/events/STH_dominion_story.218.md) after 3 days

### Triggers events

- [Truce rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_story.218.md) (`STH_dominion_story.218`)

## Triggered By (1)

Events that fire this event:

- [The Dominion behind the attacks](https://www.stnewhorizons.org/ai/events/STH_dominion_story.211.md) (`STH_dominion_story.211`) - via option 3 "Promise to stay out of the Gamma Quadrant."

## Triggers (2)

Events this event fires:

- [Truce accepted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.217.md) (`STH_dominion_story.217`) - from option 1
- [Truce rejected](https://www.stnewhorizons.org/ai/events/STH_dominion_story.218.md) (`STH_dominion_story.218`) - from option 2

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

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
- depth 14: [Offer for a truce received](https://www.stnewhorizons.org/ai/events/STH_dominion_story.216.md) (`STH_dominion_story.216`) <- **this event**

## Flags set by this event

`wormhole_truce_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
