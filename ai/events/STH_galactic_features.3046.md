# Crash Landing

- **Type:** Event
- **ID:** `STH_galactic_features.3046`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3046](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3046)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Crash Landing (text key `STH_galactic_features.3046.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_crash_landing` ([image](https://www.stnewhorizons.org/pictures/crash_landing.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

\[veridian_ship.GetName\] hurtles towards the planet's surface at incredible speeds, and only the skills of the helms person manage to level the descent and prevent further disaster. As the ship hits the planet's surface gauging a deep wound into the surrounding forest and sliding for miles before coming to its final resting place.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"veridian_ship"* is set
  - Remember this as target *"veridian_crash_ship"*

## Options (1)

1. The end of a legend.

## Option 1 of 1: The end of a legend.

Button text key: `STH_galactic_features.3046.a`

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"veridian_ship"* is set
  - **The leader:**
    - Unassign leader
  - Destroy Ship: THIS
- Add Relic: The crashed remains of a Hero Ship
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
  - Set Leader: Event Target:Veridian Ship Leader

## Triggered By (2)

Events that fire this event:

- [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3043.md) (`STH_galactic_features.3043`) - via option 1 "They died, as they lived, a hero.", option 2 "They died, as they lived, a hero."
- [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3044.md) (`STH_galactic_features.3044`) - via option 1 "This is what we do.", option 2 "This is what we do."

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Duras Sisters Defeated](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3033.md) (`STH_galactic_features.3033`)
- depth 1: [Time is the fire in which we burn](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3036.md) (`STH_galactic_features.3036`)
- depth 2: [So many things unfinished in our lives](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3037.md) (`STH_galactic_features.3037`)
- depth 3: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3038.md) (`STH_galactic_features.3038`)
- depth 4: [Time has no meaning there](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3039.md) (`STH_galactic_features.3039`)
- depth 5: [You could stay forever...](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3040.md) (`STH_galactic_features.3040`)
- depth 6: [Sometimes it takes courage to try](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3042.md) (`STH_galactic_features.3042`)
- depth 7: [Never let them take you off the bridge of that ship](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3043.md) (`STH_galactic_features.3043`)
- depth 8: [Crash Landing](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3046.md) (`STH_galactic_features.3046`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
