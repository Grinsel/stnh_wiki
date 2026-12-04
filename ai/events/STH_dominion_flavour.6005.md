# STH_dominion_flavour.6005

- **Type:** Event
- **ID:** `STH_dominion_flavour.6005`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6005](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Where:**
    - Is Capital System: **no**
  - Remember this as target *"tribute_system"*
  - Set star flag *"tribute_system"* (30 days)
- **Randomly choose one of:**
  - **20:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"the_dominion"* is set
      - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
      - Remember this as target *"dom_owner_target"*
      - Set country flag *"dominion_member_tribute_energy"* (30 days)
      - Huge Fixed Energy Reward: **yes**
  - **20:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"the_dominion"* is set
      - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
      - Remember this as target *"dom_owner_target"*
      - Set country flag *"dominion_member_tribute_resources"* (30 days)
      - Gain Minerals +5000, Alloys +5000, Food +5000
    - **Add Trust:**
      - `amount = 30`
      - Who: Event Target:Dom Owner Target
  - **15:**
    - **Modifier:**
      - `factor = 0`
      - Fleets: fewer than 2
    - **Modifier:**
      - `factor = 2`
      - Fleets: more than 2
    - Set country flag *"dominion_member_tribute_shipbuilder"* (30 days)
    - **Pick a random country:**
      - **Where:**
        - Country flag *"the_dominion"* is set
      - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
      - Remember this as target *"dom_owner_target"*
      - Set country flag *"dominion_member_tribute_ships"* (30 days)
      - Trigger event [STH_dominion_flavour.6006](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6006.md) after 4 days
    - **Add Trust:**
      - `amount = 5030`
      - Who: Event Target:Dom Owner Target
  - **10:**
    - **Modifier:**
      - `factor = 0`
      - Num Starbases: at most 4
    - **Pick a random system:**
      - **Where:**
        - Star flag *"tribute_system"* is set
      - **Starbase:**
        - Transfer ownership to: Target "the dominion"
    - **Pick a random country:**
      - **Where:**
        - Country flag *"the_dominion"* is set
      - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
      - Remember this as target *"dom_owner_target"*
      - Set country flag *"dominion_member_tribute_system"* (30 days)
    - **Add Trust:**
      - `amount = 70`
      - Who: Event Target:Dom Owner Target
  - **1:**
    - **Randomly choose one of:**
      - **30:**
        - **Pick a random owned ship:**
          - **Where:**
            - Is In Combat: **no**
          - Destroy Ship: This
        - **Pick a random country:**
          - **Where:**
            - Country flag *"the_dominion"* is set
          - Set country flag *"dominion_member_tribute_punish_ship"* (30 days)
          - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
          - Remember this as target *"dom_owner_target"*
          - Set country flag *"dominion_member_tribute_punish"* (30 days)
      - **25:**
        - **Pick a random owned planet:**
          - **Where:**
            - Is not the capital
          - +25 Add Planet Devastation
        - **Pick a random country:**
          - **Where:**
            - Country flag *"the_dominion"* is set
          - Set country flag *"dominion_member_tribute_punish_planet"* (30 days)
          - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
          - Remember this as target *"dom_owner_target"*
          - Set country flag *"dominion_member_tribute_punish"* (30 days)
      - **30:**
        - **Pick a random owned leader:**
          - **Where:**
            - Is the ruler
          - **Kill leader:**
            - Show Notification: **yes**
        - **Pick a random country:**
          - **Where:**
            - Country flag *"the_dominion"* is set
          - Set country flag *"dominion_member_tribute_punish_leader"* (30 days)
          - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
          - Remember this as target *"dom_owner_target"*
          - Set country flag *"dominion_member_tribute_punish"* (30 days)
      - **20:**
        - **Pick a random country:**
          - **Where:**
            - Country flag *"the_dominion"* is set
          - Set country flag *"dominion_member_tribute_punish_nothing"* (30 days)
          - Trigger event [STH_dominion_flavour.6002](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) after 2 days
          - Remember this as target *"dom_owner_target"*
          - Set country flag *"dominion_member_tribute_punish"* (30 days)

## Triggered By (1)

Events that fire this event:

- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6001.md) (`STH_dominion_flavour.6001`) - via option 1 "AI choice."

## Triggers (2)

Events this event fires:

- [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`) - from the event's own effects (not a specific option)
- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6006.md) (`STH_dominion_flavour.6006`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md)
- depth 1: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6001.md) (`STH_dominion_flavour.6001`)
- depth 2: [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`)
- depth 2: [`STH_dominion_flavour.6005`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6005.md) <- **this event**
- depth 2: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6006.md) (`STH_dominion_flavour.6006`)
- depth 3: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6003.md) (`STH_dominion_flavour.6003`)
- depth 3: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6004.md) (`STH_dominion_flavour.6004`)

## Flags set by this event

`dominion_member_tribute_energy`, `dominion_member_tribute_punish`, `dominion_member_tribute_punish_leader`, `dominion_member_tribute_punish_nothing`, `dominion_member_tribute_punish_planet`, `dominion_member_tribute_punish_ship`, `dominion_member_tribute_resources`, `dominion_member_tribute_shipbuilder`, `dominion_member_tribute_ships`, `dominion_member_tribute_system`, `tribute_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
