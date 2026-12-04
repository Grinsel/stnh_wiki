# Crash Site

- **Type:** Event
- **ID:** `STH_dominion_flavour.2025`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2025](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Crash Site (text key `STH_dominion_flavour.2025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theShip1` ([image](https://www.stnewhorizons.org/pictures/theShip1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The \[FromFrom.Owner.GetName\] has located a crashed \[Root.GetName\] warship on the surface of \[From.GetName\], but has refused our demands to allow the \[Root.GetName\] access to the site.

While the vessel has value, the potential that the Founder assigned to the ship may still be alive is the most pressing concern.

## Options (1)

1. They will pay for this.

## Option 1 of 1: They will pay for this.

Button text key: `STH_dominion_flavour.2025.a`

## Triggered By (1)

Events that fire this event:

- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2021.md) (`STH_dominion_flavour.2021`) - via option 1 "Reject \[changelingEmpire.GetName\]'s demands."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2020.md) (`STH_dominion_flavour.2020`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2020.md) (`STH_dominion_flavour.2020`)
- depth 1: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2021.md) (`STH_dominion_flavour.2021`)
- depth 1: [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2024.md) (`STH_dominion_flavour.2024`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2022.md) (`STH_dominion_flavour.2022`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2023.md) (`STH_dominion_flavour.2023`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2025.md) (`STH_dominion_flavour.2025`) <- **this event**
- depth 2: [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2026.md) (`STH_dominion_flavour.2026`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
