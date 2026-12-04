# STH_hero_age.18

- **Type:** Event
- **ID:** `STH_hero_age.18`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.18](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Is Any Starfleet Empire: **yes**
- **For any owned leader where:**
  - Leader flag *"mburnham"* is set
  - Has Total Skill: at least 5

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"mburnham"* is set
  - **If the following is true:**
    - Is Stnh Commander: **yes**
    - +5 Has Total Skill
    - **None of these:**
      - Has trait **Commodore**
      - Has trait **Fleet Admiral**
      - Has trait **Rear Admiral**
  - **Then do:**
    - Lose trait: **Fleet Captain**
    - Gain trait: **Commodore**
  - **If the following is true:**
    - Is Stnh Commander: **yes**
    - Has Total Skill: at least 7
  - **Then do:**
    - Lose trait: **Commodore**
    - Gain trait: **Rear Admiral**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggered By (3)

Events that fire this event:

- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.502.md) (`STH_shipyards.502`) - via option 1 "Understood."
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.520.md) (`STH_shipyards.520`) - via option 1 "Understood."
- [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.534.md) (`STH_shipyards.534`) - via option 1 "Understood."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [A new ship has been commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.520.md) (`STH_shipyards.520`)
- depth 7: [`STH_hero_age.18`](https://www.stnewhorizons.org/ai/events/STH_hero_age.18.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
