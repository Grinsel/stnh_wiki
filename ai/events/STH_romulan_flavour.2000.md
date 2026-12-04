# STH_romulan_flavour.2000

- **Type:** Event
- **ID:** `STH_romulan_flavour.2000`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.2000](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.2000)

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

- Years passed: more than 11
- Country flag *"romulan_star_empire"* is set
- Target "garidian republic" exists
- **None of these:**
  - Global flag *"STH_canon_mode_on"* is set
  - Country flag *"garidian_republic_expansion_denied"* is set
  - Country flag *"garidian_republic_expansion_allowed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "Garidian expansion question event"*
- Trigger event [STH_romulan_flavour.2001](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2001.md) after 50 days (random delay up to 20 days)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (1)

Events this event fires:

- [The Garidian expansion](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2001.md) (`STH_romulan_flavour.2001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_romulan_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.2000`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2000.md) <- **this event**
- depth 1: [The Garidian expansion](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2001.md) (`STH_romulan_flavour.2001`)
- depth 2: [`STH_romulan_flavour.2002`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2002.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
