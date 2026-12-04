# STH_gamma.1

- **Type:** Event
- **ID:** `STH_gamma.1`
- **Listed in:** [Events > STH_gamma](https://www.stnewhorizons.org/ai/events/groups/sth-gamma.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.1](https://www.stnewhorizons.org/events.html?namespace=STH_gamma&selectedEvent=STH_gamma.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gamma` (faction: generic, category: misc, 73 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_expedition_gamma_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Multiplayer: **no**
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 200
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 75
- Is player-controlled
- Is at peace
- Is a normal country
- Is not a Machine Empire
- Is Infester: **no**
- Country flag *"alpha_beta_empire"* is set
- Global flag *"bajoran_wormhole_discovered"* is set
- **Any one of:**
  - **For any owned planet where:**
    - Has Carrier Flag: Planet Bajor
  - **For any subject where:**
    - Country flag *"bajoran_republic"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_gamma.3](https://www.stnewhorizons.org/ai/events/STH_gamma.3.md)
- **Randomly choose one of:**
  - **80:**
    - Trigger event [STH_gamma.2](https://www.stnewhorizons.org/ai/events/STH_gamma.2.md) after 10 days
  - **20:**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (2)

Events this event fires:

- [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.2.md) (`STH_gamma.2`) - from the event's own effects (not a specific option)
- [`STH_gamma.3`](https://www.stnewhorizons.org/ai/events/STH_gamma.3.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_gamma.1`](https://www.stnewhorizons.org/ai/events/STH_gamma.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gamma.1`](https://www.stnewhorizons.org/ai/events/STH_gamma.1.md) <- **this event**
- depth 1: [Expedition to the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_gamma.2.md) (`STH_gamma.2`)
- depth 1: [`STH_gamma.3`](https://www.stnewhorizons.org/ai/events/STH_gamma.3.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
