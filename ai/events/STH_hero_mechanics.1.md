# STH_hero_mechanics.1

- **Type:** Event
- **ID:** `STH_hero_mechanics.1`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.1](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hero_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"the_borg_collective"* is set
  - Country flag *"the_dominion"* is set
  - Country flag *"leader_retirement_cooldown"* is set
- **For any owned leader where:**
  - **None of these:**
    - Leader flag *"dax"* is set
    - Leader flag *"jonathanArcher"* is set
    - Leader flag *"jeanlucPicard"* is set
    - Leader flag *"philippaGeorgiou"* is set
    - Leader flag *"jamesKirk"* is set
    - Leader flag *"drmccoy"* is set
    - Leader flag *"martokLeader"* is set
    - Has trait **Career Leader**
  - Has Total Skill: at least 5
  - Leader Age: at least 90

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - **None of these:**
      - Leader flag *"dax"* is set
      - Leader flag *"jonathanArcher"* is set
      - Leader flag *"jeanlucPicard"* is set
      - Leader flag *"philippaGeorgiou"* is set
      - Leader flag *"jamesKirk"* is set
      - Leader flag *"drmccoy"* is set
      - Leader flag *"martokLeader"* is set
      - Has trait **Career Leader**
    - Has Total Skill: at least 5
    - Leader Age: at least 90
  - Remember this as target *"potential_retirement_leader"*
  - **Set Timed Leader Flag:**
    - Flag: Considering Retirement
    - `days = 10`
  - **The owner:**
    - **Randomly choose one of:**
      - **75:**
      - **35:**
        - Trigger event [STH_hero_mechanics.2](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.2.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.2.md) (`STH_hero_mechanics.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_hero_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.1.md) <- **this event**
- depth 1: [Career decision to be made](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.2.md) (`STH_hero_mechanics.2`)

## Flags set by this event

`considering_retirement`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
