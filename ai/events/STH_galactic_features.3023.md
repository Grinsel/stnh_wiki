# Crew Member Wounded

- **Type:** Event
- **ID:** `STH_galactic_features.3023`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3023](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Crew Member Wounded (text key `STH_galactic_features.3023.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_amargosa_observatory4` ([image](https://www.stnewhorizons.org/pictures/amargosa_observatory4.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The Doctor is apparently prepared to defend his research with fierce determination and equipped with a deadly hand phaser, he is able to injure \[amargosa_ship_leader.GetName\]. As the Security Chief rushes to aid his Captain, Soran escapes to a hidden Bird-of-Prey.

The Captain has the presence of mind to direct his officer to scan some of the remaining torpedoes and they recover some limited knowledge of a space entity named the Nexus and these Trilithium Torpedoes that lay scattered about.

With the shockwave from the exploding sun fast approaching the away team beam away from the station.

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

1. Warp Speed Now!

## Option 1 of 1: Warp Speed Now!

Button text key: `STH_galactic_features.3023.a`

### Effects

- Small Fixed Unity Cost: **yes**
- Set country flag *"generations_2"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"amargosa_ship_leader"* is set
  - -100 Add Experience
  - Gain trait: **Maimed**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"amargosa_fleet"* is set
  - Set Event Locked: **no**

### Flags set

`generations_2`

## Triggered By (1)

Events that fire this event:

- [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`) - via option 1 "Attempt to Stop him."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`)
- depth 2: [The Doctor Escapes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3022.md) (`STH_galactic_features.3022`)
- depth 2: [Crew Member Wounded](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3023.md) (`STH_galactic_features.3023`) <- **this event**
- depth 2: [\[amargosa_ship_leader.GetName\] Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3024.md) (`STH_galactic_features.3024`)
- depth 2: [Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) (`STH_galactic_features.3025`)
- depth 3: [An Appointment with Eternity](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3026.md) (`STH_galactic_features.3026`)

## Flags set by this event

`generations_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
