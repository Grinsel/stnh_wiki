# STH_malon_flavour.1

- **Type:** Event
- **ID:** `STH_malon_flavour.1`
- **Listed in:** [Events > STH_malon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-malon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_malon_flavour&selectedEvent=STH_malon_flavour.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_malon_flavour` (faction: generic, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_malon_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"malon_sanctity"* is set
- **Not:** Country flag *"malon_waste_disposal"* is set
- **For any owned planet where:**
  - **None of the following:**
    - **The planet:**
      - Has Carrier Flag: Waste Build Up

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **60:**
  - **45:**
    - Trigger event [STH_malon_flavour.2](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) after 30 days (random delay up to 7 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Triggers (1)

Events this event fires:

- [Waste Management](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) (`STH_malon_flavour.2`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_malon_flavour.1`](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.1.md) <- **this event**
- depth 1: [Waste Management](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.2.md) (`STH_malon_flavour.2`)
- depth 2: [Waste ready for collection](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.11.md) (`STH_malon_flavour.11`)
- depth 2: [Theta radiation subsides](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.3.md) (`STH_malon_flavour.3`)
- depth 2: [Theta Radiation ready to be dumped](https://www.stnewhorizons.org/ai/events/STH_malon_flavour.4.md) (`STH_malon_flavour.4`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
