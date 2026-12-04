# Federation War Council Emergency Session

- **Type:** Event
- **ID:** `STH_federation_council.6`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.6](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation War Council Emergency Session (text key `STH_federation_council.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationEarth` ([image](https://www.stnewhorizons.org/pictures/federationEarth.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

The \[ufp_member_war_concerns.GetName\] have accepted our offer to send an envoy escorted by one of our Starships. The team will attempt to offset the fears of the \[ufp_member_war_concerns.GetName\] government and despite the ongoing war this is a vitally important mission to for the Federation council to ensure that it remains unified during this trying time. Our envoy \[ufp_envoy.GetName\] will accompany the ship and crew to \[ufp_member_war_concerns.capital_scope.GetName\].

## Trigger Conditions

The event can only fire if:

- Is at war
- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Remember this as target *"ufp_member_war_concerns"*
- **Pick a random country:**
  - **Where:**
    - Is at war with The root scope -> The owner
  - Remember this as target *"ufp_war_country"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Envoy
  - Remember this as target *"ufp_envoy"*

## Options (3)

1. Dispatch an admiral.
2. Dispatch a scientist.
3. Dispatch a Legendary Leader.

## Option 1 of 3: Dispatch an admiral.

Button text key: `STH_federation_council.6.a`

### Effects

- **Enable special project:**
  - Name: Emergency Council Session
  - Location: Event Target:Ufp Member War Concerns.Capital Scope

## Option 2 of 3: Dispatch a scientist.

Button text key: `STH_federation_council.6.b`

### Effects

- **Enable special project:**
  - Name: Emergency Council Session
  - Location: Event Target:Ufp Member War Concerns.Capital Scope

## Option 3 of 3: Dispatch a Legendary Leader.

Button text key: `STH_federation_council.6.c`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader Class: Legendary Leader

### Effects

- **Enable special project:**
  - Name: Emergency Council Session
  - Location: Event Target:Ufp Member War Concerns.Capital Scope

## Triggered By (1)

Events that fire this event:

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`) - via option 2 "Send a diplomatic team to discuss the war."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) (`STH_federation_council.4`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) (`STH_federation_council.9`)
- depth 2: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.6.md) (`STH_federation_council.6`) <- **this event**
- depth 2: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.3.md) (`STH_federation_council.3`)
- depth 3: [`STH_federation_council.2`](https://www.stnewhorizons.org/ai/events/STH_federation_council.2.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
