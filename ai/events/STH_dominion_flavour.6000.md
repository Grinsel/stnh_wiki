# STH_dominion_flavour.6000

- **Type:** Event
- **ID:** `STH_dominion_flavour.6000`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6000](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.6000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set
- Has adopted tradition **Tribute is Life**
- **Count Subject:**
  - Count: more than 1

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - **Random Subject:**
    - **Where:**
      - Is Dominion Member:
      - **Not:** Country flag *"dominion_member_tribute_cooldown"* is set
    - Trigger event [STH_dominion_flavour.6001](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6001.md) (random delay up to 30 days)
    - Remember this as target *"dominion_member_tribute_country"*
    - Set country flag *"dominion_member_tribute_country"* (30 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6001.md) (`STH_dominion_flavour.6001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_dominion_flavour.6000`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6000.md) <- **this event**
- depth 1: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6001.md) (`STH_dominion_flavour.6001`)
- depth 2: [An offering from one of our Member Worlds](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6002.md) (`STH_dominion_flavour.6002`)
- depth 2: [`STH_dominion_flavour.6005`](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6005.md)
- depth 2: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6006.md) (`STH_dominion_flavour.6006`)
- depth 3: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6003.md) (`STH_dominion_flavour.6003`)
- depth 3: [A tribute to the Founders](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.6004.md) (`STH_dominion_flavour.6004`)

## Flags set by this event

`dominion_member_tribute_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
