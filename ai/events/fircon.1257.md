# Tractable and Fertile: Samples Studied

- **Type:** Event
- **ID:** `fircon.1257`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1257](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1257)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** Tractable and Fertile: Samples Studied (text key `fircon.1257.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_alien_cavemen` ([image](https://www.stnewhorizons.org/pictures/alien_cavemen.webp))
- **Source file:** `first_contact_dlc_events.txt`

## Description

Our analysis of collected fertilizer samples from \[FromFrom.Owner.Capital.GetName\] has provided valuable insights into pre-FTL agricultural practices, some so novel that they could actually bolster our own techniques. By all accounts, this was a worthwhile endeavor, and a successful mission.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"society_insights"*

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `FASCINATING`

### Effects

- **Add Observation Insight Effect:**
  - +1 VALUE
  - OUTPOST: Event Target:Pre Ftl Planet.Observation Outpost
- **If the following is true:**
  - **Target "pre ftl species":**
    - Is Lithoid: **no**
- **Then do:**
  - Apply modifier **"Food Abundance!"** for 360 days
- **Otherwise:**
  - Apply modifier **"Rock Abundance!"** for 360 days

## Triggered By (1)

Events that fire this event:

- [Tractable and Fertile](https://www.stnewhorizons.org/ai/events/fircon.1256.md) (`fircon.1256`) - via option 2 "Send a team to obtain a sample."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`fircon.1255`](https://www.stnewhorizons.org/ai/events/fircon.1255.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.1255`](https://www.stnewhorizons.org/ai/events/fircon.1255.md)
- depth 1: [Tractable and Fertile](https://www.stnewhorizons.org/ai/events/fircon.1256.md) (`fircon.1256`)
- depth 2: [Tractable and Fertile: Samples Studied](https://www.stnewhorizons.org/ai/events/fircon.1257.md) (`fircon.1257`) <- **this event**

## Flags set by this event

`society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
