# Leader Killed!

- **Type:** Event
- **ID:** `STH_relics_flavour.2103`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2103](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Leader Killed! (text key `STH_relics_flavour.2103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tantalusDevice2` ([image](https://www.stnewhorizons.org/pictures/tantalusDevice2.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

\[assassinated_leader.GetName\] has mysteriously disappeared directly from their office. Foul play is suspected, as this bears all the hallmarks of the Tantalus Field!

Billions across \[Root.GetName\] space have united mourning \[assassinated_leader.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"assassinated_leader_targetted_country"*
- Assassinate Random Leader: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_relics_flavour.2103.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_relics_flavour.2104](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2104.md)
  - Sth Register Espionage Detection: **yes**

### Triggers events

- [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2104.md) (`STH_relics_flavour.2104`)

## Triggered By (1)

Events that fire this event:

- [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`) - via option 1 "Proceed."

## Triggers (1)

Events this event fires:

- [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2104.md) (`STH_relics_flavour.2104`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`)
- depth 1: [Tantalus Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md) (`STH_relics_flavour.2101`)
- depth 1: [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2103.md) (`STH_relics_flavour.2103`) <- **this event**
- depth 2: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2104.md) (`STH_relics_flavour.2104`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
