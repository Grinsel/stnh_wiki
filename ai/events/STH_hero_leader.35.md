# Young Capellan Hero

- **Type:** Event
- **ID:** `STH_hero_leader.35`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.35](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.35)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Young Capellan Hero (text key `STH_hero_leader.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

We have been approached by a young warrior from the planet Capella, a number of years ago during an expedition to the planet one of our leaders saved the young man's life. He wishes to apply for Starfleet Academy and serve the country which saved his life all those years ago.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Options (2)

1. Grant him permission.
2. We do not need any more leaders.

## Option 1 of 2: Grant him permission.

Button text key: `STH_hero_leader.35.a`

### Effects

- Trigger event [STH_hero_leader.36](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) after 2000 days (random delay up to 400 days)

### Triggers events

- [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`)

## Option 2 of 2: We do not need any more leaders.

Button text key: `STH_hero_leader.35.b`

### Effects

- Gain Energy Credits +200, Trained Officers +1

## Triggered By (1)

Events that fire this event:

- [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`) - via option 1 "Take the Topaline."

## Triggers (1)

Events this event fires:

- [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`) - from option 1

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fridayschild.1`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.1.md)
- depth 1: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.2.md) (`STH_fridayschild.2`)
- depth 2: [Friday's Child Secured the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.10.md) (`STH_fridayschild.10`)
- depth 2: [Friday's Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.3.md) (`STH_fridayschild.3`)
- depth 2: [Friday's Child The Coup](https://www.stnewhorizons.org/ai/events/STH_fridayschild.4.md) (`STH_fridayschild.4`)
- depth 2: [Friday's Child Lost the Topaline](https://www.stnewhorizons.org/ai/events/STH_fridayschild.9.md) (`STH_fridayschild.9`)
- depth 3: [`STH_fridayschild.5`](https://www.stnewhorizons.org/ai/events/STH_fridayschild.5.md)
- depth 4: [Saved the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.6.md) (`STH_fridayschild.6`)
- depth 4: [Failed to save the Child](https://www.stnewhorizons.org/ai/events/STH_fridayschild.7.md) (`STH_fridayschild.7`)
- depth 5: [Young Capellan Hero](https://www.stnewhorizons.org/ai/events/STH_hero_leader.35.md) (`STH_hero_leader.35`) <- **this event**
- depth 6: [Capellan graduates with honours](https://www.stnewhorizons.org/ai/events/STH_hero_leader.36.md) (`STH_hero_leader.36`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
