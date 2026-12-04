# STH_admonition.1

- **Type:** Event
- **ID:** `STH_admonition.1`
- **Listed in:** [Events > STH_admonition](https://www.stnewhorizons.org/ai/events/groups/sth-admonition.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1](https://www.stnewhorizons.org/events.html?namespace=STH_admonition&selectedEvent=STH_admonition.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_admonition` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_admonition_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: STH Aia Flag

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Trigger event [STH_admonition.2](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) after 900 days (random delay up to 100 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Triggers (1)

Events this event fires:

- [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_admonition.1`](https://www.stnewhorizons.org/ai/events/STH_admonition.1.md) <- **this event**
- depth 1: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.2.md) (`STH_admonition.2`)
- depth 2: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.3.md) (`STH_admonition.3`)
- depth 3: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.4.md) (`STH_admonition.4`)
- depth 4: [`STH_admonition.7`](https://www.stnewhorizons.org/ai/events/STH_admonition.7.md)
- depth 5: [The Zhat Vash](https://www.stnewhorizons.org/ai/events/STH_admonition.8.md) (`STH_admonition.8`)
- depth 3: [`STH_fix.6`](https://www.stnewhorizons.org/ai/events/STH_fix.6.md)
- depth 4: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.20.md) (`STH_admonition.20`)
- depth 4: [Zhat Vash - New Recruit](https://www.stnewhorizons.org/ai/events/STH_admonition.31.md) (`STH_admonition.31`)
- depth 5: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.5.md) (`STH_admonition.5`)
- depth 5: [The Admonition](https://www.stnewhorizons.org/ai/events/STH_admonition.6.md) (`STH_admonition.6`)
- depth 5: [`STH_admonition.10`](https://www.stnewhorizons.org/ai/events/STH_admonition.10.md)
- depth 5: [Scientist died](https://www.stnewhorizons.org/ai/events/STH_admonition.21.md) (`STH_admonition.21`)
- depth 5: [`STH_admonition.30`](https://www.stnewhorizons.org/ai/events/STH_admonition.30.md)
- depth 6: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.11.md) (`STH_admonition.11`)
- depth 7: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.12.md) (`STH_admonition.12`)
- depth 7: [Zhat Vash - Intelligence Report](https://www.stnewhorizons.org/ai/events/STH_admonition.13.md) (`STH_admonition.13`)
- depth 8: [Zhat Vash - Mission Successful](https://www.stnewhorizons.org/ai/events/STH_admonition.14.md) (`STH_admonition.14`)
- depth 8: [Zhat Vash - Mission Failure](https://www.stnewhorizons.org/ai/events/STH_admonition.17.md) (`STH_admonition.17`)
- depth 9: [Scientist no longer interested in synthetic research](https://www.stnewhorizons.org/ai/events/STH_admonition.15.md) (`STH_admonition.15`)
- depth 9: [Scientist found dead](https://www.stnewhorizons.org/ai/events/STH_admonition.16.md) (`STH_admonition.16`)
- depth 9: [Scientist approached by mysterious figure](https://www.stnewhorizons.org/ai/events/STH_admonition.18.md) (`STH_admonition.18`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
