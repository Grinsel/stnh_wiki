# STH_romulan_flavour.25

- **Type:** Event
- **ID:** `STH_romulan_flavour.25`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.25](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Source file:** `STH_romulan_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 20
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

- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Military Ship**
    - Is In Combat: **no**
    - The leader exists
    - **The leader:**
      - Has Total Skill: fewer than 3
      - Is Stnh Commander: **yes**
      - **Not:** Leader flag *"talShiarInvestigated"* is set
  - **Randomly choose one of:**
    - **40:**
    - **50:**
      - Trigger event [STH_romulan_flavour.20](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.20.md) after 70 days (random delay up to 20 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Triggers (1)

Events this event fires:

- [An odd report](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.20.md) (`STH_romulan_flavour.20`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_romulan_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.25.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.25.md) <- **this event**
- depth 1: [An odd report](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.20.md) (`STH_romulan_flavour.20`)
- depth 2: [Authorisation accepted](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.21.md) (`STH_romulan_flavour.21`)
- depth 2: [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.22.md) (`STH_romulan_flavour.22`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.23.md) (`STH_romulan_flavour.23`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.24.md) (`STH_romulan_flavour.24`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
