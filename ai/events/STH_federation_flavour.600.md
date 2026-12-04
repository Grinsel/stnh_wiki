# STH_federation_flavour.600

- **Type:** Event
- **ID:** `STH_federation_flavour.600`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.600](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.600)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Years passed: more than 5
- Is Any Starfleet Empire: **yes**
- **Not:** Country flag *"starfleet_launched_concert"* is set
- **For any owned fleet where:**
  - Ship class is **Science Ship**
  - Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"starfleet_launched_concert"* (7200 days)
- **Pick a random owned ship:**
  - **Where:**
    - Ship class is **Science Ship**
    - Is In Combat: **no**
    - The leader exists
  - Trigger event [STH_federation_flavour.602](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.602.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_random_pulse_country`

## Triggers (1)

Events this event fires:

- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.602.md) (`STH_federation_flavour.602`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_federation_flavour.600`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.600.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_flavour.600`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.600.md) <- **this event**
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.602.md) (`STH_federation_flavour.602`)

## Flags set by this event

`starfleet_launched_concert`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
