# STH_dominion_war.1

- **Type:** Event
- **ID:** `STH_dominion_war.1`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.1](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_war` (faction: dominion, category: war, 16 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_war_expansion_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Sth Dominion War Refresh Targets: **yes**
- **If the following is true:**
  - **Any one of:**
    - Global flag *"sth_dominion_war_in_progress"* is set
    - **All of:**
      - Global flag *"dominion_war_point_of_no_return"* is set
      - **Not:** Global flag *"dominion_war_complete"* is set
- **Then do:**
  - **If the following is true:**
    - Target "cardassian union" exists
    - **Target "cardassian union":**
      - Is Dominion Member: **yes**
    - **Not:** Country flag *"sth_dominion_forward_deployment_complete"* is set
  - **Then do:**
    - Trigger event [STH_dominion_war.10](https://www.stnewhorizons.org/ai/events/STH_dominion_war.10.md) after 1 days
  - **If the following is true:**
    - Global flag *"sth_dominion_war_in_progress"* is set
    - Target "cardassian union" exists
    - **Target "cardassian union":**
      - Is Dominion Member: **yes**
      - **None of the following:**
        - **Any Situation:**
          - Is Situation Type: The Cost of Dominion Membership
  - **Then do:**
    - **Target "cardassian union":**
      - **Start Situation:**
        - Type: The Cost of Dominion Membership
        - **Target:** event_target:the_dominion
  - **If the following is true:**
    - Global flag *"sth_dominion_war_in_progress"* is set
    - **Not:** Global flag *"bajoran_wormhole_mined"* is set
    - **Not:** Country flag *"sth_dominion_reinforcement_cooldown"* is set
  - **Then do:**
    - Set country flag *"sth_dominion_reinforcement_cooldown"* (720 days)
    - Trigger event [STH_dominion_war.11](https://www.stnewhorizons.org/ai/events/STH_dominion_war.11.md) after 5 days
  - **If the following is true:**
    - Global flag *"sth_dominion_war_in_progress"* is set
    - Global flag *"bajoran_wormhole_mined"* is set
    - Target "cardassian union" exists
    - **Target "cardassian union":**
      - Is Dominion Member: **yes**
    - **Not:** Country flag *"sth_dominion_local_reinforcement_cooldown"* is set
  - **Then do:**
    - Set country flag *"sth_dominion_local_reinforcement_cooldown"* (1080 days)
    - Trigger event [STH_dominion_war.12](https://www.stnewhorizons.org/ai/events/STH_dominion_war.12.md) after 5 days
  - **If the following is true:**
    - Global flag *"sth_dominion_war_in_progress"* is set
    - Target "united federation of planets" exists
    - **Target "united federation of planets":**
      - Is independent
      - **Not:** Country flag *"sth_dominion_coalition_checked"* is set
      - **Not:** Is at war with Target "the dominion"
  - **Then do:**
    - **Target "united federation of planets":**
      - Trigger event [STH_dominion_war.20](https://www.stnewhorizons.org/ai/events/STH_dominion_war.20.md) after 5 days
  - **If the following is true:**
    - Global flag *"sth_dominion_war_in_progress"* is set
    - Target "klingon empire" exists
    - **Target "klingon empire":**
      - Is independent
      - **Not:** Country flag *"sth_dominion_coalition_checked"* is set
      - **Not:** Is at war with Target "the dominion"
  - **Then do:**
    - **Target "klingon empire":**
      - Trigger event [STH_dominion_war.20](https://www.stnewhorizons.org/ai/events/STH_dominion_war.20.md) after 8 days
  - **If the following is true:**
    - Global flag *"sth_dominion_war_in_progress"* is set
    - Target "romulan star empire" exists
    - Target "quadrant invasion target" exists
    - **Target "romulan star empire":**
      - Is independent
      - **Not:** Is at war with Target "the dominion"
    - **Target "quadrant invasion target":**
      - **Not:** Country flag *"sth_pale_moonlight_offered"* is set
  - **Then do:**
    - **Target "quadrant invasion target":**
      - Trigger event [STH_dominion_war.30](https://www.stnewhorizons.org/ai/events/STH_dominion_war.30.md) after 30 days
- **Otherwise:**
  - Sth Dominion War Cleanup Expansion: **yes**
  - **For every country:**
    - **Where:**
      - Country flag *"sth_pale_moonlight_active"* is set OR Country flag *"sth_pale_moonlight_offered"* is set OR Country flag *"sth_cardassian_pressure_active"* is set
    - Sth Dominion War Cleanup Expansion: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (5)

Events this event fires:

- [`STH_dominion_war.10`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.10.md) - from the event's own effects (not a specific option)
- [`STH_dominion_war.11`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.11.md) - from the event's own effects (not a specific option)
- [`STH_dominion_war.12`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.12.md) - from the event's own effects (not a specific option)
- [The Alpha Quadrant Stands Together](https://www.stnewhorizons.org/ai/events/STH_dominion_war.20.md) (`STH_dominion_war.20`) - from the event's own effects (not a specific option)
- [In the Pale Moonlight](https://www.stnewhorizons.org/ai/events/STH_dominion_war.30.md) (`STH_dominion_war.30`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_war.1`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.1.md) <- **this event**
- depth 1: [`STH_dominion_war.10`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.10.md)
- depth 1: [`STH_dominion_war.11`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.11.md)
- depth 1: [`STH_dominion_war.12`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.12.md)
- depth 1: [The Alpha Quadrant Stands Together](https://www.stnewhorizons.org/ai/events/STH_dominion_war.20.md) (`STH_dominion_war.20`)
- depth 1: [In the Pale Moonlight](https://www.stnewhorizons.org/ai/events/STH_dominion_war.30.md) (`STH_dominion_war.30`)
- depth 2: [The Dominion Arrives](https://www.stnewhorizons.org/ai/events/STH_dominion_war.13.md) (`STH_dominion_war.13`)

## Flags set by this event

`sth_dominion_local_reinforcement_cooldown`, `sth_dominion_reinforcement_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
