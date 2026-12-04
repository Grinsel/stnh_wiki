# The Undiscovered Country

- **Type:** Event
- **ID:** `STH_federation_story.1013`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1013](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1013)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Undiscovered Country (text key `STH_federation_story.1013.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_good` ([image](https://www.stnewhorizons.org/pictures/diplomacy_good.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

It appears the Klingons were impressed with our efforts this evening and are eager to resume more formal discussions with us.

Few would have expected a pleasant meal with a party of Klingon warriors, but despite a few cultural mishaps it was a good evening.

**Condition** (this text is used if):

- Country flag *"vi_tuc_reaction_good"* is set

## Description variant 2 of 2

Reports suggest the Klingons were far from impressed with their treatment during their stay on our ship claiming we failed to treat them with the honour and respect they deserved.

This hasn't got proceedings off to the start we would have hoped for.

**Condition** (this text is used if):

- Country flag *"vi_tuc_reaction_bad"* is set

## Options (1)

1. Negotiations start first thing in the morning.

## Option 1 of 1: Negotiations start first thing in the morning.

Button text key: `STH_federation_story.1013.a`

### Effects

- Trigger event [STH_federation_story.1014](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md)

### Triggers events

- [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md)

## Triggered By (1)

Events that fire this event:

- [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`) - via option 1 "An excellent start to proceedings.", option 2 "A poor way to start."

## Triggers (1)

Events this event fires:

- [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`)
- depth 6: [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)
- depth 7: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
