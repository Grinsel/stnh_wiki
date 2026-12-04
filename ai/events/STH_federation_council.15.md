# Federation War Council Emergency Session

- **Type:** Event
- **ID:** `STH_federation_council.15`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.15](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation War Council Emergency Session (text key `STH_federation_council.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:council_member.capital_scope`
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\]!

We want to commend the success of Starfleet in their recent victory and let them know that all of the Federation is behind them and the people of \[ufp_war_good.GetName\] support the brave efforts of our troops! Let's win this war for all of the United Federation of Planets.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Is at war

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"ufp_war_good"* is set
  - Remember this as target *"ufp_war_good"*

## Options (1)

1. Close the council session.

## Option 1 of 1: Close the council session.

Button text key: `STH_federation_council.10.a`

### Effects

- Apply modifier **"UFP War Morale Boost"** for 360 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Remove country flag *"fed_council_request_war_bad"*
  - **Remove Opinion Modifier:**
    - Who: Root
    - Modifier: Deep concerns over ongoing war

## Triggered By (1)

Events that fire this event:

- [`STH_federation_council.13`](https://www.stnewhorizons.org/ai/events/STH_federation_council.13.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_council.13`](https://www.stnewhorizons.org/ai/events/STH_federation_council.13.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_council.13`](https://www.stnewhorizons.org/ai/events/STH_federation_council.13.md)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.15.md) (`STH_federation_council.15`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
