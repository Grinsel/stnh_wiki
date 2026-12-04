# Shipboard Activities

- **Type:** Event
- **ID:** `STH_federation_flavour.610`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.610](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.610)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Shipboard Activities (text key `STH_federation_flavour.610.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_holoShootingRange1` ([image](https://www.stnewhorizons.org/pictures/holoShootingRange1.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Always practical, the crew of the \[Root.GetFleetName\] took the news of their downtime with equimony and set up a strict regime of training.

To make it more engaging and to fit with the \[Root.Owner.GetCaptainTitle\]'s order to relax, the crew has decided to make the fire-range training exercise into a competition.

The winner, a recent transfer to security, received a crate of Saurian Brandy which was quickly shared among the department.

## Options (1)

1. Well played.

## Option 1 of 1: Well played.

Button text key: `STH_federation_flavour.610.a`

### Effects

- **The leader:**
  - +1000 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.610.md) (`STH_federation_flavour.610`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
