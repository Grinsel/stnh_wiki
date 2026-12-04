# Observatory Under Attack

- **Type:** Event
- **ID:** `STH_galactic_features.3020`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3020](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Observatory Under Attack (text key `STH_galactic_features.3020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_amargosa_observatory` ([image](https://www.stnewhorizons.org/pictures/amargosa_observatory.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

The \[amargosa_ship.GetName\] arrives at the stricken observatory too late to stop the attack, but were able to pick up faint life signs from within the complex. Sending an away team down to investigate, they find a number of scientists including the Research Team director, Dr. Tolian Soran, an El-Aurian with notable work into the life-cycle of stellar objects.

Despite objections from the Doctor the scientists are recovered and brought back aboard \[amargosa_ship.GetName\].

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

1. Captain, the Doctor has returned to the Station?!

## Option 1 of 1: Captain, the Doctor has returned to the Station?!

Button text key: `STH_galactic_features.3020.a`

### Effects

- Trigger event [STH_galactic_features.3021](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) after 2 days

### Triggers events

- [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`)

## Triggers (1)

Events this event fires:

- [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Observatory Under Attack](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3020.md) (`STH_galactic_features.3020`) <- **this event**
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3021.md) (`STH_galactic_features.3021`)
- depth 2: [The Doctor Escapes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3022.md) (`STH_galactic_features.3022`)
- depth 2: [Crew Member Wounded](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3023.md) (`STH_galactic_features.3023`)
- depth 2: [\[amargosa_ship_leader.GetName\] Killed](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3024.md) (`STH_galactic_features.3024`)
- depth 2: [Star Explodes](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3025.md) (`STH_galactic_features.3025`)
- depth 3: [An Appointment with Eternity](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3026.md) (`STH_galactic_features.3026`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
