# Flagship disbanded

- **Type:** Event
- **ID:** `STH_hero_ship_design.2`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.2](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship_design` (faction: generic, category: misc, 23 events)
- **Title:** Flagship disbanded (text key `STH_hero_ship_design.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_utopiaPlanitia` ([image](https://www.stnewhorizons.org/pictures/utopiaPlanitia.webp))
- **Source file:** `STH_hero_ship_design.txt`

## Description

The pride of the fleet, the \[From.GetName\] has been retired. Whilst the vessel has served us well, the retirement of the ship will allow a new flagship to be constructed.

## Trigger Conditions

The event can only fire if:

- The source exists
- **The source:**
  - Fleet flag *"flag_ship"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"heroship"*
- **The owner:**
  - Remove country flag *"flag_ship_owned"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_hero_ship_design.2.a`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_disbanded`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
