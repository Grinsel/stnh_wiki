# STH_dominion_war.33

- **Type:** Event
- **ID:** `STH_dominion_war.33`
- **Listed in:** [Events > STH_dominion_war](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.33](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_war&selectedEvent=STH_dominion_war.33)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_war` (faction: dominion, category: war, 16 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_war_expansion_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **45:**
    - **Modifier:**
      - `factor = 3`
      - Country flag *"sth_pale_moonlight_sisko"* is set
    - **Modifier:**
      - `factor = 5`
      - Country flag *"sth_pale_moonlight_garak"* is set
    - Trigger event [STH_dominion_war.34](https://www.stnewhorizons.org/ai/events/STH_dominion_war.34.md) after 1 days
  - **35:**
    - **Modifier:**
      - `factor = 2`
      - Country flag *"sth_pale_moonlight_sisko"* is set
    - **Modifier:**
      - `factor = 2`
      - Country flag *"sth_pale_moonlight_garak"* is set
    - Trigger event [STH_dominion_war.35](https://www.stnewhorizons.org/ai/events/STH_dominion_war.35.md) after 1 days
  - **20:**
    - **Modifier:**
      - `factor = 0.25`
      - Country flag *"sth_pale_moonlight_sisko"* is set
    - **Modifier:**
      - `factor = 0.1`
      - Country flag *"sth_pale_moonlight_garak"* is set
    - Trigger event [STH_dominion_war.36](https://www.stnewhorizons.org/ai/events/STH_dominion_war.36.md) after 1 days

## Triggers (3)

Events this event fires:

- [The Romulans Enter the War](https://www.stnewhorizons.org/ai/events/STH_dominion_war.34.md) (`STH_dominion_war.34`) - from the event's own effects (not a specific option)
- [A Necessary Lie](https://www.stnewhorizons.org/ai/events/STH_dominion_war.35.md) (`STH_dominion_war.35`) - from the event's own effects (not a specific option)
- [The Deception Exposed](https://www.stnewhorizons.org/ai/events/STH_dominion_war.36.md) (`STH_dominion_war.36`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_dominion_war.33`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.33.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_war.33`](https://www.stnewhorizons.org/ai/events/STH_dominion_war.33.md) <- **this event**
- depth 1: [The Romulans Enter the War](https://www.stnewhorizons.org/ai/events/STH_dominion_war.34.md) (`STH_dominion_war.34`)
- depth 1: [A Necessary Lie](https://www.stnewhorizons.org/ai/events/STH_dominion_war.35.md) (`STH_dominion_war.35`)
- depth 1: [The Deception Exposed](https://www.stnewhorizons.org/ai/events/STH_dominion_war.36.md) (`STH_dominion_war.36`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
