# STH_relics_flavour.2200

- **Type:** Event
- **ID:** `STH_relics_flavour.2200`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2200](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_relics_flavour.txt`

## Trigger Conditions

The event can only fire if:

- **For any owned ship where:**
  - Ship size is **Research Station**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **75:**
  - **25:**
    - **Modifier:**
      - `factor = 0`
      - Country flag *"crystalline.jewel_first_use_block"* is set
    - Trigger event [STH_relics_flavour.2201](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2201.md) after 30 days (random delay up to 15 days)
- **If the following is true:**
  - Country flag *"crystalline.jewel_first_use_block"* is set
- **Then do:**
  - Remove country flag *"crystalline.jewel_first_use_block"*

## Triggers (1)

Events this event fires:

- [Gravimetric disturbances getting severe!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2201.md) (`STH_relics_flavour.2201`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_relics_flavour.2200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2200.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_relics_flavour.2200`](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2200.md) <- **this event**
- depth 1: [Gravimetric disturbances getting severe!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2201.md) (`STH_relics_flavour.2201`)
- depth 2: [The station is ripped apart](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2202.md) (`STH_relics_flavour.2202`)
- depth 2: [The jewel beamed to space](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2203.md) (`STH_relics_flavour.2203`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
