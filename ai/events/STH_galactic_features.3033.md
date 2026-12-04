# Duras Sisters Defeated

- **Type:** Event
- **ID:** `STH_galactic_features.3033`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3033](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3033)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Duras Sisters Defeated (text key `STH_galactic_features.3033.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

As the Duras Sister's ship explodes in a fireball, the \[veridian_ship.GetName\] begins to access the damage, the first shot having previously taken the shields down resulting in extensive damage across the ship's key systems.

The Chief Engineer frantically calls the bridge about the last torpedo which hit the ship.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"lursa_betor_defeated"* is set
  - Global flag *"lursa_betor_defeated_flag_complete"* is set
- Country flag *"generations_battle_flag"* is set
- **FROM:**
  - Country flag *"duras_rebellion_country"* is set
- **FromFromFrom:**
  - Fleet flag *"duras_rebellion_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"lursa_betor_defeated"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"duras_rebellion_country"* is set
  - Destroy country: yes
- **Randomly choose one of:**
  - **80:**
    - Set country flag *"enterpriseD_crash"*
  - **20:**
    - Set country flag *"enterpriseD_lives"*

## Options (2)

1. The Warp Core is going critical.
2. The Warp Core is going critical.

## Option 1 of 2: The Warp Core is going critical.

Button text key: `STH_galactic_features.3033.a`

### Shows if

The option is only shown if:

- Country flag *"enterpriseD_crash"* is set

### Effects

- Trigger event [STH_galactic_features.3036](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) after 1 days
- Set global flag *"lursa_betor_defeated_flag_complete"*

### Triggers events

- [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)

### Flags set

`lursa_betor_defeated_flag_complete`

## Option 2 of 2: The Warp Core is going critical.

Button text key: `STH_galactic_features.3033.a`

### Shows if

The option is only shown if:

- Country flag *"enterpriseD_lives"* is set

### Effects

- Trigger event [STH_galactic_features.3036](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) after 1 days
- Set global flag *"lursa_betor_defeated_flag_complete"*

### Triggers events

- [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)

### Flags set

`lursa_betor_defeated_flag_complete`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`) - from option 1, option 2

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`) <- **this event**
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)
- depth 2: [So many things unfinished in our lives](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3037.md) (`STH_galactic_features.3037`)
- depth 3: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3038.md) (`STH_galactic_features.3038`)
- depth 4: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3039.md) (`STH_galactic_features.3039`)
- depth 5: [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`)
- depth 6: [Who am I to argue with history?](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3041.md) (`STH_galactic_features.3041`)
- depth 6: [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`)
- depth 6: [History Repeats itself](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3045.md) (`STH_galactic_features.3045`)
- depth 7: [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3043.md) (`STH_galactic_features.3043`)
- depth 7: [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3044.md) (`STH_galactic_features.3044`)
- depth 8: [Crash Landing](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3046.md) (`STH_galactic_features.3046`)
- depth 2: [Duras Sisters Victorious](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3035.md) (`STH_galactic_features.3035`)

## Flags set by this event

`enterpriseD_crash`, `enterpriseD_lives`, `lursa_betor_defeated`, `lursa_betor_defeated_flag_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
