# Metaphasic Particles Collector

- **Type:** Event
- **ID:** `STH_relics_flavour.1002`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1002](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Metaphasic Particles Collector (text key `STH_relics_flavour.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bakucollector` ([image](https://www.stnewhorizons.org/pictures/bakucollector.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The unique metaphasic radiation within the belt surrounding the planet of Ba'ku offers dramatic life extension and wound regeneration possibilities.

A metaphasic collector has been designed to launch an injector assembly that will start a thermolytic reaction within the radiation, enabling the particles to be harvested, though with a small chance of rendering the planet uninhabitable.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_relics_flavour.1000.a`

### Effects

- Add Relic: Metaphasic Collector

## Triggered By (2)

Events that fire this event:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`) - via its own effects (not a specific option)
- [`theFederation.1011`](https://www.stnewhorizons.org/ai/events/theFederation.1011.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [Metaphasic Particles Collector](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1002.md) (`STH_relics_flavour.1002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
