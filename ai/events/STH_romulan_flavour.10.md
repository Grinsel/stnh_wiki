# STH_romulan_flavour.10

- **Type:** Event
- **ID:** `STH_romulan_flavour.10`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.10](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_romulan_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 25
- Country flag *"romulan_star_empire"* is set
- **For any owned fleet where:**
  - The leader exists
  - **The leader:**
    - Has Total Skill: fewer than 3
    - Is Stnh Commander: **yes**
    - **Not:** Leader flag *"talShiarInvestigated"* is set
  - Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - The leader exists
    - **The leader:**
      - Has Total Skill: fewer than 3
      - **Not:** Leader flag *"talShiarOrderInvestigated"* is set
    - Is In Combat: **no**
  - **Randomly choose one of:**
    - **70:**
    - **15:**
      - Trigger event [STH_romulan_flavour.11](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.11.md) after 40 days (random delay up to 10 days)
    - **15:**
      - Trigger event [STH_romulan_flavour.14](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.14.md) after 40 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Triggers (2)

Events this event fires:

- [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.11.md) (`STH_romulan_flavour.11`) - from the event's own effects (not a specific option)
- [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.14.md) (`STH_romulan_flavour.14`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_romulan_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.10.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.10.md) <- **this event**
- depth 1: [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.11.md) (`STH_romulan_flavour.11`)
- depth 1: [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.14.md) (`STH_romulan_flavour.14`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.12.md) (`STH_romulan_flavour.12`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.13.md) (`STH_romulan_flavour.13`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.15.md) (`STH_romulan_flavour.15`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.16.md) (`STH_romulan_flavour.16`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
