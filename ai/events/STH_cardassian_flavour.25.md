# STH_cardassian_flavour.25

- **Type:** Event
- **ID:** `STH_cardassian_flavour.25`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.25](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_cardassian_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 20
- Country flag *"cardassian_union"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - The leader exists
    - Ship class is **Military Ship**
    - **The leader:**
      - Has Total Skill: fewer than 3
      - Is Stnh Commander: **yes**
      - **Not:** Leader flag *"obsidianOrderInvestigated"* is set
    - Is In Combat: **no**
  - **Randomly choose one of:**
    - **60:**
    - **30:**
      - Trigger event [STH_cardassian_flavour.20](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.20.md) after 30 days (random delay up to 10 days)
    - **10:**
      - Trigger event [STH_cardassian_flavour.17](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.17.md) after 30 days (random delay up to 10 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Triggers (2)

Events this event fires:

- [A Strange Discovery](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.17.md) (`STH_cardassian_flavour.17`) - from the event's own effects (not a specific option)
- [An odd Report](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.20.md) (`STH_cardassian_flavour.20`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_cardassian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.25.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_cardassian_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.25.md) <- **this event**
- depth 1: [A Strange Discovery](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.17.md) (`STH_cardassian_flavour.17`)
- depth 1: [An odd Report](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.20.md) (`STH_cardassian_flavour.20`)
- depth 2: [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.18.md) (`STH_cardassian_flavour.18`)
- depth 2: [Obsidian Lockbox](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.19.md) (`STH_cardassian_flavour.19`)
- depth 2: [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.21.md) (`STH_cardassian_flavour.21`)
- depth 2: [Authorisation Accepted](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.22.md) (`STH_cardassian_flavour.22`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.23.md) (`STH_cardassian_flavour.23`)
- depth 2: [Authorisation Denied](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.24.md) (`STH_cardassian_flavour.24`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
