# Shipboard Activities

- **Type:** Event
- **ID:** `STH_federation_flavour.620`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.620](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.620)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Shipboard Activities (text key `STH_federation_flavour.620.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_captainPicardDay1` ([image](https://www.stnewhorizons.org/pictures/captainPicardDay1.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

The officers of the \[Root.GetFleetName\] have declared today to be \[Root.Owner.GetCaptainTitle\] \[Root.Leader.GetName\] Day.

Ornaments, a plethora of confections and drinks from the \[Root.Owner.GetCaptainTitle\]'s home city and an assortment of colorful banners have all been planned.

## Options (1)

1. A role model.

## Option 1 of 1: A role model.

Button text key: `STH_federation_flavour.620.a`

### Effects

- **The leader:**
  - +250 Add Experience
- ***Behind the scenes:***
  - Trigger event [STH_federation_flavour.621](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.621.md) after 360 days
  - Set ship flag *"captain_day_ship"*
  - **The leader:**
    - **Set Timed Leader Flag:**
      - Flag: Captain Day Leader
      - `years = 2`
  - **The owner:**
    - Set country flag *"captain_day_country"* (2 years)

### Triggers events

- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.621.md) (`STH_federation_flavour.621`)

### Flags set

`captain_day_country`, `captain_day_leader`, `captain_day_ship`

## Triggered By (1)

Events that fire this event:

- [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.621.md) (`STH_federation_flavour.621`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_flavour.603`](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.603.md)
- depth 1: [Shipboard Activities](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.620.md) (`STH_federation_flavour.620`) <- **this event**

## Flags set by this event

`captain_day_country`, `captain_day_leader`, `captain_day_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
