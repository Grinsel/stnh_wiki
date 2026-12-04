# Federation War Council Emergency Session

- **Type:** Event
- **ID:** `STH_federation_council.5`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.5](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation War Council Emergency Session (text key `STH_federation_council.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Location scope:** `event_target:council_member.capital_scope`
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Hello \[Root.GetRulerName\] we have considered the message given in the last Federation council meeting and whilst we understand the reasoning on why you feel you must lead this Federation into a war, we must stand firm behind our pacifist views and lodge an official protest against this war.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- Is at war

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Remember this as target *"ufp_member_war_concerns"*

## Options (3)

1. We regret this stance.
2. Send a diplomatic team to discuss the war.
3. Your cowardice has been noted.

## Option 1 of 3: We regret this stance.

Button text key: `STH_federation_council.5.a`

## Option 2 of 3: Send a diplomatic team to discuss the war.

Button text key: `STH_federation_council.5.b`

### Effects

- Trigger event [STH_federation_council.6](https://www.stnewhorizons.org/ai/events/STH_federation_council.6.md) after 5 days

### Triggers events

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.6.md) (`STH_federation_council.6`)

## Option 3 of 3: Your cowardice has been noted.

Button text key: `STH_federation_council.5.c`

### Effects

- Apply modifier **"UFP War Morale Boost"** for 360 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Remove country flag *"fed_council_request_war_bad"*
  - Apply opinion modifier *"opinion_ufp_war_concerns_2"* towards The root scope
- **Add Trust:**
  - `amount = -50`
  - Who: Event Target:Ufp Member War Concerns

## Triggered By (2)

Events that fire this event:

- [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`) - via option 1 "We wage this war to defend the ideals of the Federation.", option 2 "Give a passionate speach in favour of unity."
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.3.md) (`STH_federation_council.3`) - via option 1 "We will arrange a council session."

## Triggers (1)

Events this event fires:

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.6.md) (`STH_federation_council.6`) - from option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) (`STH_federation_council.4`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`) <- **this event**
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) (`STH_federation_council.9`)
- depth 2: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.6.md) (`STH_federation_council.6`)
- depth 2: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.3.md) (`STH_federation_council.3`)
- depth 3: [`STH_federation_council.2`](https://www.stnewhorizons.org/ai/events/STH_federation_council.2.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
