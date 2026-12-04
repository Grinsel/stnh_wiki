# Flagship destroyed.

- **Type:** Event
- **ID:** `STH_hero_ship_design.3`
- **Listed in:** [Events > STH_hero_ship_design](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship-design.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.3](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship_design&selectedEvent=STH_hero_ship_design.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship_design` (faction: generic, category: misc, 23 events)
- **Title:** Flagship destroyed. (text key `STH_hero_ship_design.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_exploding_ship` ([image](https://www.stnewhorizons.org/pictures/exploding_ship.webp))
- **Source file:** `STH_hero_ship_design.txt`

## Description

The pride of the fleet,\[FromFrom.GetName\], has been destroyed in battle by the \[FromFromFrom.GetName\] of the \[From.GetName\]!

The destruction of our flagship has sent waves of discontent rippling through the \[Root.GetName\]. A new vessel should be constructed soon.

## Trigger Conditions

The event can only fire if:

- The source's source exists
- **The source's source:**
  - Fleet flag *"flag_ship"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"heroship"*
- **The owner:**
  - Remove country flag *"flag_ship_owned"*

## Options (1)

1. This is a disaster!

## Option 1 of 1: This is a disaster!

Button text key: `STH_hero_ship_design.3.a`

### Effects

- Apply modifier **"Flagship Destroyed"** for 2 years
- Remove country flag *"flag_ship_owned"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_victim`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
