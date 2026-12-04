# The Doctor Escapes

- **Type:** Event
- **ID:** `STH_galactic_features.3022`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3022](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** The Doctor Escapes (text key `STH_galactic_features.3022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_amargosa_observatory3` ([image](https://www.stnewhorizons.org/pictures/amargosa_observatory3.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

After a short phaser fight, the Doctor is beamed away from the battle by a previously cloaked Bird-of-Prey, looking around \[amargosa_ship_leader.GetName\] finds evidence of other Trilithium torpedoes with pre-programmed destinations as well as a series of notes containing details about a ribbon in space, called the Nexus.

Whatever the Doctor was doing here will have to wait as the shockwave from the exploding star is approaching the observatory.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"drsoran"* is set
  - Remember this globally as target *"drsoran"*
  - Exile leader as: drsoran_amargosa
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"amargosa_ship_leader"* is set
  - Remember this globally as target *"amargosa_ship_leader"*

## Options (1)

1. Get us out of here!

## Option 1 of 1: Get us out of here!

Button text key: `STH_galactic_features.3022.a`

### Effects

- Set country flag *"generations_1"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"amargosa_ship_leader"* is set
  - +100 Add Experience
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"amargosa_fleet"* is set
  - Set Event Locked: **no**

### Flags set

`generations_1`

## Triggered By (1)

Events that fire this event:

- [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`) - via option 1 "Attempt to Stop him."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`)
- depth 2: [The Doctor Escapes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3022.md) (`STH_galactic_features.3022`) <- **this event**
- depth 2: [Crew Member Wounded](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3023.md) (`STH_galactic_features.3023`)
- depth 2: [\[amargosa_ship_leader.GetName\] Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3024.md) (`STH_galactic_features.3024`)
- depth 2: [Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) (`STH_galactic_features.3025`)
- depth 3: [An Appointment with Eternity](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3026.md) (`STH_galactic_features.3026`)

## Flags set by this event

`generations_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
