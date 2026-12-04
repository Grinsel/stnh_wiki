# Federation Failure

- **Type:** Event
- **ID:** `STH_hero_mechanics.159`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.159](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.159)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Federation Failure (text key `STH_hero_mechanics.159.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_ensign_ro` ([image](https://www.stnewhorizons.org/pictures/ensign_ro.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

The Starfleet officer in charge of investigating the attacks on our planet has reported that they have been unable to identify who was responsible for the bombing of our planet. We have no choice but to hold any and all Bajorans responsible for the atrocities and our faith in Starfleet remains justifiably low.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Bajoran Rebels Target
  - Remember this as target *"bajoran_rebels_target"*

## Options (1)

1. Starfleet Fools.

## Option 1 of 1: Starfleet Fools.

Button text key: `STH_hero_mechanics.159.a`

### Effects

- **Add Trust:**
  - Who: Event Target:United Federation Of Planets
  - `amount = -30`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
