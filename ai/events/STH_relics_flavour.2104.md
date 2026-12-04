# Tantalus Field

- **Type:** Event
- **ID:** `STH_relics_flavour.2104`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2104](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2104)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Tantalus Field (text key `STH_relics_flavour.2104.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tantalusDevice2` ([image](https://www.stnewhorizons.org/pictures/tantalusDevice2.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The Tantalus Field has successfully eliminated \[FromFrom.GetTitle\] \[FromFrom.GetName\] in what was framed as a mysterious disappearance.

No evidence of our involvement was detected.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_relics_flavour.2104.a`

### Effects

- Small Fixed Influence Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2103.md) (`STH_relics_flavour.2103`) - via option 1 "Unfortunate."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`)
- depth 1: [Tantalus Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md) (`STH_relics_flavour.2101`)
- depth 1: [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2103.md) (`STH_relics_flavour.2103`)
- depth 2: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2104.md) (`STH_relics_flavour.2104`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
