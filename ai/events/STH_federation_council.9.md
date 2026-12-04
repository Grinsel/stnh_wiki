# Federation War Council Emergency Session

- **Type:** Event
- **ID:** `STH_federation_council.9`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.9](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.9)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation War Council Emergency Session (text key `STH_federation_council.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil2` ([image](https://www.stnewhorizons.org/pictures/federationCouncil2.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

What started off as a small debate over the ongoing war effort has escalated as the government on \[ufp_member_war_concerns.capital_scope.GetName\] have been lobbying against the war. They have gained a number of key allies in the Federation council chambers as fellow member worlds \[ufp_member_war_concerns_1.GetName\], \[ufp_member_war_concerns_2.GetName\] have joined their voices together against the war and protesting against how the situation has been handled by the Federation leadership and Starfleet's admiralty.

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
- **Pick a random country:**
  - **Where:**
    - Country type is **Ufp Member World** OR Country flag *"united_federation_of_planets_member"* is set
    - **None of these:**
      - Country flag *"federation_founder"* is set
      - Country flag *"fed_council_request_war_bad"* is set
  - Remember this as target *"ufp_member_war_concerns_1"*
  - Set country flag *"ufp_member_war_concerns_1"* (10 days)
- **Pick a random country:**
  - **Where:**
    - Country type is **Ufp Member World** OR Country flag *"united_federation_of_planets_member"* is set
    - **None of these:**
      - Country flag *"federation_founder"* is set
      - Country flag *"ufp_member_war_concerns_1"* is set
      - Country flag *"fed_council_request_war_bad"* is set
  - Remember this as target *"ufp_member_war_concerns_2"*
  - Set country flag *"ufp_member_war_concerns_2"* (10 days)
- **Pick a random country:**
  - **Where:**
    - Country type is **Ufp Member World** OR Country flag *"united_federation_of_planets_member"* is set
    - **None of these:**
      - Country flag *"federation_founder"* is set
      - Country flag *"fed_council_request_war_bad"* is set
      - Country flag *"ufp_member_war_concerns_1"* is set
      - Country flag *"ufp_member_war_concerns_2"* is set
  - Remember this as target *"ufp_member_war_concerns_3"*
  - Set country flag *"ufp_member_war_concerns_3"* (10 days)

## Options (1)

1. This is disappointing.

## Option 1 of 1: This is disappointing.

Button text key: `STH_federation_council.9.a`

### Effects

- Apply modifier **"UFP War Morale Negativity"** for 360 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Remove country flag *"fed_council_request_war_bad"*
  - Apply opinion modifier *"opinion_ufp_war_concerns_2"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"ufp_member_war_concerns_1"* is set
  - Apply opinion modifier *"opinion_ufp_war_concerns_1"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"ufp_member_war_concerns_2"* is set
  - Apply opinion modifier *"opinion_ufp_war_concerns_1"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"ufp_member_war_concerns_3"* is set
  - Apply opinion modifier *"opinion_ufp_war_concerns_1"* towards Target "united federation of planets"

## Triggered By (2)

Events that fire this event:

- [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`) - via option 4 "Dismiss the concerns as trivial."
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.3.md) (`STH_federation_council.3`) - via option 2 "We are at war, now is not the time!"

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) (`STH_federation_council.4`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) (`STH_federation_council.9`) <- **this event**
- depth 2: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.6.md) (`STH_federation_council.6`)
- depth 2: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.3.md) (`STH_federation_council.3`)
- depth 3: [`STH_federation_council.2`](https://www.stnewhorizons.org/ai/events/STH_federation_council.2.md)

## Flags set by this event

`ufp_member_war_concerns_1`, `ufp_member_war_concerns_2`, `ufp_member_war_concerns_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
