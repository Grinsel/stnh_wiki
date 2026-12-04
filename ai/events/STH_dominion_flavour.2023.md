# Crash Site

- **Type:** Event
- **ID:** `STH_dominion_flavour.2023`
- **Listed in:** [Events > STH_dominion_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2023](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_flavour&selectedEvent=STH_dominion_flavour.2023)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_flavour` (faction: dominion, category: misc, 120 events)
- **Title:** Crash Site (text key `STH_dominion_flavour.2023.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theShip1` ([image](https://www.stnewhorizons.org/pictures/theShip1.webp))
- **Source file:** `STH_dominion_flavour_events.txt`

## Description

The \[FromFrom.GetName\]'s threats have proven effective, our assets on \[From.GetName\] have been decimated by a surgical strike which has resulted in the destruction of the vessel after the apparent recovery of an item from within it.

How this will impact the \[Root.Owner.GetName\]'s relations with the \[FromFrom.GetName\] remains uncertain.

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_dominion_flavour.2023.a`

### Effects

- **If the following is true:**
  - Has Hp Percentage: more than 0.16
- **Then do:**
  - **Randomly choose one of:**
    - **10:**
      - +5 Reduce Hp Percent
    - **10:**
      - +15 Reduce Hp Percent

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
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2022.md) (`STH_dominion_flavour.2022`)
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2023.md) (`STH_dominion_flavour.2023`) <- **this event**
- depth 2: [Crash Site](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2025.md) (`STH_dominion_flavour.2025`)
- depth 2: [Recovered Founder](https://www.stnewhorizons.org/ai/events/STH_dominion_flavour.2026.md) (`STH_dominion_flavour.2026`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
