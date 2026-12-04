# STH_hirogen_mechanics.1

- **Type:** Event
- **ID:** `STH_hirogen_mechanics.1`
- **Listed in:** [Events > STH_hirogen_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hirogen-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hirogen_mechanics&selectedEvent=STH_hirogen_mechanics.1](https://www.stnewhorizons.org/events.html?namespace=STH_hirogen_mechanics&selectedEvent=STH_hirogen_mechanics.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hirogen_mechanics` (faction: hirogen, category: misc, 5 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_hirogen_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"hirogen_hunters"* is set
- Uses Farmer Hunter: **yes**
- **Any Owned Pop Job:**
  - Has Job Type: Prey
- Has policy: *"twoyearly_ON"*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hirogen_mechanics.1"*
- **Pick a random owned planet:**
  - **Where:**
    - **Any Owned Pop Job:**
      - Has Job Type: Prey
  - **Randomly choose one of:**
    - **33:**
    - **67:**
      - Remember this as target *"STH_hunter_mechanics_prey_pop_planet"*
      - **Random Owned Pop Job:**
        - **Where:**
          - Has Job Type: Prey
        - Remember this as target *"STH_hunter_mechanics_prey_pop"*
      - **If the following is true:**
        - The owner exists
      - **Then do:**
        - **The owner:**
          - Trigger event [STH_hirogen_mechanics.2](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.2.md) after 7 days (random delay up to 31 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [We have exhausted a group of prey...](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.2.md) (`STH_hirogen_mechanics.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_hirogen_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hirogen_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.1.md) <- **this event**
- depth 1: [We have exhausted a group of prey...](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.2.md) (`STH_hirogen_mechanics.2`)
- depth 2: [The hunt goes well](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.3.md) (`STH_hirogen_mechanics.3`)
- depth 2: [The hunt is successful](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.4.md) (`STH_hirogen_mechanics.4`)
- depth 2: [The prey was too cunning](https://www.stnewhorizons.org/ai/events/STH_hirogen_mechanics.5.md) (`STH_hirogen_mechanics.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
