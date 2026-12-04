# Federation War Council Emergency Session

- **Type:** Event
- **ID:** `STH_federation_council.3`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.3](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation War Council Emergency Session (text key `STH_federation_council.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationFlag` ([image](https://www.stnewhorizons.org/pictures/federationFlag.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Following the outbreak of the war against \[ufp_war_country.GetName\] the Federation council representative on behalf of the member world \[ufp_member_war_concerns.GetName\] has requested an urgent session of the Federation council to be held to discuss their concerns about the war. They have requested that we contact them immediately via the Contact screen to discuss their concerns.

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

## Options (2)

1. We will arrange a council session.
2. We are at war, now is not the time!

## Option 1 of 2: We will arrange a council session.

Button text key: `STH_federation_council.3.a`

### Effects

- **Randomly choose one of:**
  - **60:**
    - **Modifier:**
      - `factor = 2`
      - **For any owned leader where:**
        - Is the ruler
        - Has Total Skill: at least 4
    - **Modifier:**
      - `factor = 2`
      - **Has Councilor:**
        - Councilor: Senior Ambassador
    - Trigger event [STH_federation_council.4](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) after 20 days (random delay up to 10 days)
  - **40:**
    - **Modifier:**
      - `factor = 4`
      - **For any owned leader where:**
        - Is the ruler
        - Has Total Skill: at most 2
    - Trigger event [STH_federation_council.5](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) after 20 days (random delay up to 10 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Apply opinion modifier *"opinion_ufp_war_concerns_1"* towards Target "united federation of planets"

### Triggers events

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) (`STH_federation_council.4`)
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`)

## Option 2 of 2: We are at war, now is not the time!

Button text key: `STH_federation_council.3.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_council_request_war_bad"* is set
  - Apply opinion modifier *"opinion_ufp_war_concerns_2"* towards Target "united federation of planets"
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
    - **25:**
      - Trigger event [STH_federation_council.8](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) after 60 days (random delay up to 20 days)
    - **25:**
      - Trigger event [STH_federation_council.9](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) after 60 days (random delay up to 20 days)

### Triggers events

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`)
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) (`STH_federation_council.9`)

## Triggered By (1)

Events that fire this event:

- [`STH_federation_council.2`](https://www.stnewhorizons.org/ai/events/STH_federation_council.2.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) (`STH_federation_council.4`) - from option 1
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`) - from option 1
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`) - from option 2
- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) (`STH_federation_council.9`) - from option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [United Federation of Planets Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.1.md) (`STH_federation_council.1`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.4.md) (`STH_federation_council.4`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.5.md) (`STH_federation_council.5`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.8.md) (`STH_federation_council.8`)
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.9.md) (`STH_federation_council.9`)
- depth 2: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.6.md) (`STH_federation_council.6`)
- depth 2: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.3.md) (`STH_federation_council.3`) <- **this event**
- depth 3: [`STH_federation_council.2`](https://www.stnewhorizons.org/ai/events/STH_federation_council.2.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
