# Duras Sisters Victorious

- **Type:** Event
- **ID:** `STH_galactic_features.3035`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3035](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3035)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Duras Sisters Victorious (text key `STH_galactic_features.3035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The Duras Sister's first attack disabled the shields and from there the attack relentlessly pummeled the ship's hull until a fatal shot hit the warp core. In a last-gasp effort to save the ship and crew the Commander attempts to 'land' the ship on the planet below.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"lursa_betor_defeated"* is set
  - Global flag *"lursa_betor_defeated_flag_complete"* is set
- Country flag *"generations_battle_flag"* is set
- **FROM:**
  - Country flag *"duras_rebellion_country"* is set
- **FromFrom:**
  - Fleet flag *"veridian_fleet"* is set
- **FromFromFrom:**
  - Fleet flag *"duras_rebellion_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"lursa_betor_defeated"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"duras_rebellion_country"* is set
  - Destroy country: yes

## Options (1)

1. The Warp Core is going critical.

## Option 1 of 1: The Warp Core is going critical.

Button text key: `STH_galactic_features.3033.a`

### Effects

- Trigger event [STH_galactic_features.3036](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) after 1 days
- Set global flag *"lursa_betor_defeated_flag_complete"*
- Set country flag *"enterpriseD_crash"*

### Triggers events

- [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)

### Flags set

`enterpriseD_crash`, `lursa_betor_defeated_flag_complete`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_victim`

## Triggers (1)

Events this event fires:

- [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`) - from option 1

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)
- depth 2: [Duras Sisters Victorious](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3035.md) (`STH_galactic_features.3035`) <- **this event**

## Flags set by this event

`enterpriseD_crash`, `lursa_betor_defeated`, `lursa_betor_defeated_flag_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
