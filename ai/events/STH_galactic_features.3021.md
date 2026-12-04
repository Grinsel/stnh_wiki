# Time is the fire in which we burn

- **Type:** Event
- **ID:** `STH_galactic_features.3021`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3021](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3021)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Time is the fire in which we burn (text key `STH_galactic_features.3021.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_amargosa_observatory2` ([image](https://www.stnewhorizons.org/pictures/amargosa_observatory2.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

Hurrying to retrieve Dr.Soran from the Observatory, \[amargosa_ship_leader.GetName\] and Security Officer find the Doctor in a previously hidden section of the station. The Doctor looks up from a console having just fired an unknown device towards the sun and past the unexpecting Starfleet ship in orbit.

The Doctor draws a weapon from beneath his cloak and fires at the away team, offering the team the chance to leave before the shockwave hits the outpost or risk all attempting a futile effort to capture him.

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
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"amargosa_fleet"* is set
  - Set Event Locked: **no**

## Options (2)

1. Attempt to Stop him.
2. Evacuate.

## Option 1 of 2: Attempt to Stop him.

Button text key: `STH_galactic_features.3021.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **70:**
      - **Modifier:**
        - **For any owned leader where:**
          - Leader flag *"amargosa_ship_leader"* is set
          - Is Hero: **yes**
      - Trigger event [STH_galactic_features.3022](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3022.md) after 2 days
    - **20:**
      - Trigger event [STH_galactic_features.3023](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3023.md) after 2 days
    - **10:**
      - Trigger event [STH_galactic_features.3024](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3024.md) after 2 days
  - Trigger event [STH_galactic_features.3025](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) after 3 days

### Triggers events

- [The Doctor Escapes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3022.md) (`STH_galactic_features.3022`)
- [Crew Member Wounded](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3023.md) (`STH_galactic_features.3023`)
- [\[amargosa_ship_leader.GetName\] Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3024.md) (`STH_galactic_features.3024`)
- [Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) (`STH_galactic_features.3025`)

## Option 2 of 2: Evacuate.

Button text key: `STH_galactic_features.3021.b`

### Effects

- Set country flag *"generations_3"*
- Trigger event [STH_galactic_features.3025](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) after 2 days

### Triggers events

- [Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) (`STH_galactic_features.3025`)

### Flags set

`generations_3`

## Triggered By (1)

Events that fire this event:

- [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`) - via option 1 "Captain, the Doctor has returned to the Station?!"

## Triggers (4)

Events this event fires:

- [The Doctor Escapes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3022.md) (`STH_galactic_features.3022`) - from option 1
- [Crew Member Wounded](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3023.md) (`STH_galactic_features.3023`) - from option 1
- [\[amargosa_ship_leader.GetName\] Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3024.md) (`STH_galactic_features.3024`) - from option 1
- [Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) (`STH_galactic_features.3025`) - from option 1, option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`) <- **this event**
- depth 2: [The Doctor Escapes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3022.md) (`STH_galactic_features.3022`)
- depth 2: [Crew Member Wounded](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3023.md) (`STH_galactic_features.3023`)
- depth 2: [\[amargosa_ship_leader.GetName\] Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3024.md) (`STH_galactic_features.3024`)
- depth 2: [Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) (`STH_galactic_features.3025`)
- depth 3: [An Appointment with Eternity](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3026.md) (`STH_galactic_features.3026`)

## Flags set by this event

`generations_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
