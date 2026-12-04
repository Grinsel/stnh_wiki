# Time Crystal Device Heist

- **Type:** Event
- **ID:** `STH_relics_flavour.1303`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1303](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1303)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Time Crystal Device Heist (text key `STH_relics_flavour.1303.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_timecrystal` ([image](https://www.stnewhorizons.org/pictures/time_crystal.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

The time crystal device has proved invaluable, allowing our agent to bypass all the security measures of a privately held offworld bank.

By defeating the magnetic locks and memorising and reciting the ten thousand digit code, the entire vault defences were bypassed enabling the transport of all goods contained within, some of which are priceless works from hundreds of civilisations.

The treasure has arrived upon \[Root.Capital.GetName\] and stands ready for \[Root.GetRulerTitle\] \[Root.GetRulerName\]'s perusal.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_relics_flavour.1303.a`

### Effects

- Large Scaling Latinum Reward: **yes**
- **Gain monthly resources (scaled):**
  - Resource: Luxuries
  - `value = 3`
  - `min = 50`
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **9:**
    - **1:**
      - Trigger event [STH_relics_flavour.1302](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) after 21 days

### Triggers events

- [Time Crystal Device Destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) (`STH_relics_flavour.1302`)

## Triggered By (1)

Events that fire this event:

- [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`) - via option 2 "The perfect tool for a bank heist!"

## Triggers (1)

Events this event fires:

- [Time Crystal Device Destroyed](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1302.md) (`STH_relics_flavour.1302`) - from option 1

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time Crystal Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1301.md) (`STH_relics_flavour.1301`)
- depth 1: [Time Crystal Device Heist](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1303.md) (`STH_relics_flavour.1303`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
