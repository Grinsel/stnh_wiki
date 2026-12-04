# Crash Site

- **Type:** Event
- **ID:** `STH_dominion_flavour.2022`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2022](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2022)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Crash Site (text key `STH_dominion_flavour.2022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theShip1` ([image](https://www.stnewhorizons.org/pictures/theShip1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

Despite the \[FromFrom.GetName\]'s threats, our assets have successfully recovered the warship and brought it into orbit of \[From.GetName\].

Despite some damage, it appears capable of entering active service.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_dominion_flavour.2022.a`

### Effects

- **Create a new fleet:**
  - Name: Recovered Vessel
  - **Effect:**
    - Transfer ownership to: Root -> Owner
    - **Create Ship Design:**
      - Design: Jem'Hadar Ship
    - **Create a new ship:**
      - Name:
      - Design: Last Created Design
      - Graphical Culture: Dominion 01
    - Set Location: Root
    - Set Fleet Stance: Aggressive

## After Effects

Executed after the player has picked an option (whichever it is):

- **The fleet:**
  - Set Event Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2021.md) (`STH_dominion_flavour.2021`) - via option 1 "Reject \[changelingEmpire.GetName\]'s demands."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2020.md) (`STH_dominion_flavour.2020`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2020.md) (`STH_dominion_flavour.2020`)
- depth 1: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2021.md) (`STH_dominion_flavour.2021`)
- depth 1: [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2024.md) (`STH_dominion_flavour.2024`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2022.md) (`STH_dominion_flavour.2022`) <- **this event**
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2023.md) (`STH_dominion_flavour.2023`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2025.md) (`STH_dominion_flavour.2025`)
- depth 2: [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2026.md) (`STH_dominion_flavour.2026`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
