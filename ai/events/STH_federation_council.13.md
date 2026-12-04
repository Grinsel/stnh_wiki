# STH_federation_council.13

- **Type:** Event
- **ID:** `STH_federation_council.13`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.13](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_council_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Is at war
- Is Multiplayer: **no**
- **For any country where:**
  - Country flag *"united_federation_of_planets"* is set
  - **None of these:**
    - Country flag *"fed_council_war_objection"* is set
    - Country flag *"fed_council_pro_war"* is set
  - Country type is **Ufp Member World** OR Country flag *"united_federation_of_planets_member"* is set
  - **Any one of:**
    - Has **Militarist** ethic
    - Has **Fanatic Militarist** ethic
    - Has **Authoritarian** ethic
    - Has **Fanatic Authoritarian** ethic
    - Has civic **Warrior Culture**
    - Has civic **Warriors of Kahless**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **90:**
  - **10:**
    - Set country flag *"fed_council_pro_war"* (60 days)
    - **Pick a random country:**
      - **Where:**
        - Country type is **Ufp Member World** OR Country flag *"united_federation_of_planets_member"* is set
        - **Any one of:**
          - Has **Militarist** ethic
          - Has **Fanatic Militarist** ethic
          - Has **Authoritarian** ethic
          - Has **Fanatic Authoritarian** ethic
          - Has civic **Warrior Culture**
          - Has civic **Warriors of Kahless**
      - Remember this as target *"ufp_member_war_concerns"*
      - Set country flag *"fed_council_request_war_good"* (60 days)
      - Set country flag *"fed_council_request"* (60 days)
    - Trigger event [STH_federation_council.15](https://www.stnewhorizons.org/ai/events/STH_federation_council.15.md) after 5 days (random delay up to 2 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_space_battle_won`

## Triggers (1)

Events this event fires:

- [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.15.md) (`STH_federation_council.15`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_council.13`](https://www.stnewhorizons.org/ai/events/STH_federation_council.13.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_council.13`](https://www.stnewhorizons.org/ai/events/STH_federation_council.13.md) <- **this event**
- depth 1: [Federation War Council Emergency Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.15.md) (`STH_federation_council.15`)

## Flags set by this event

`fed_council_pro_war`, `fed_council_request`, `fed_council_request_war_good`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
