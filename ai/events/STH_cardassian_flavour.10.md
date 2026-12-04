# STH_cardassian_flavour.10

- **Type:** Event
- **ID:** `STH_cardassian_flavour.10`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.10](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Source file:** `STH_cardassian_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"cardassian_union"* is set
  - **For any owned fleet where:**
    - The leader exists
- **Then do:**
  - **Pick a random owned fleet:**
    - **Where:**
      - The leader exists
    - Trigger event [STH_cardassian_flavour.11](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) after 1000 days (random delay up to 720 days)
- **Otherwise:**
  - Trigger event [STH_cardassian_flavour.10](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.10.md) after 7000 days (random delay up to 4500 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Triggered By (3)

Events that fire this event:

- [`STH_cardassian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.10.md) - via its own effects (not a specific option)
- [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.12.md) (`STH_cardassian_flavour.12`) - via option 1 "Acknowledged."
- [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.13.md) (`STH_cardassian_flavour.13`) - via option 1 "There is no other choice."

## Triggers (2)

Events this event fires:

- [`STH_cardassian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.10.md) - from the event's own effects (not a specific option)
- [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) (`STH_cardassian_flavour.11`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) (`STH_cardassian_flavour.11`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) (`STH_cardassian_flavour.11`)
- depth 1: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.12.md) (`STH_cardassian_flavour.12`)
- depth 1: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.13.md) (`STH_cardassian_flavour.13`)
- depth 1: [`STH_cardassian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.10.md) <- **this event**
- depth 2: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.14.md) (`STH_cardassian_flavour.14`)
- depth 3: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.15.md) (`STH_cardassian_flavour.15`)
- depth 3: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.16.md) (`STH_cardassian_flavour.16`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
