# STH_warpcapable.13

- **Type:** Event
- **ID:** `STH_warpcapable.13`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.13](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_warp_capable_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"ktarian_game_1"*
- **If the following is true:**
  - Country flag *"ktarian_game_1"* is set
- **Then do:**
  - Set country flag *"ktarian_game_2"*
- **Randomly choose one of:**
  - **70:**
    - **Modifier:**
      - `factor = 0.5`
      - Country flag *"ktarian_game_2"* is set
    - Trigger event [STH_warpcapable.14](https://www.stnewhorizons.org/ai/events/STH_warpcapable.14.md) after 3 days
  - **30:**
    - **Modifier:**
      - `add = 80`
      - Country flag *"ktarian_game_2"* is set
    - Trigger event [STH_warpcapable.15](https://www.stnewhorizons.org/ai/events/STH_warpcapable.15.md) after 3 days

## Triggers (2)

Events this event fires:

- [The Game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.14.md) (`STH_warpcapable.14`) - from the event's own effects (not a specific option)
- [The Game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.15.md) (`STH_warpcapable.15`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_warpcapable.13`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.13.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_warpcapable.13`](https://www.stnewhorizons.org/ai/events/STH_warpcapable.13.md) <- **this event**
- depth 1: [The Game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.14.md) (`STH_warpcapable.14`)
- depth 1: [The Game](https://www.stnewhorizons.org/ai/events/STH_warpcapable.15.md) (`STH_warpcapable.15`)

## Flags set by this event

`ktarian_game_1`, `ktarian_game_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
