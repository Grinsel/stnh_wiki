# A chance at peace

- **Type:** Event
- **ID:** `STH_situation.49`
- **Listed in:** [Events > STH_situation](https://www.stnewhorizons.org/ai/events/groups/sth-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.49](https://www.stnewhorizons.org/events.html?namespace=STH_situation&selectedEvent=STH_situation.49)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_situation` (faction: generic, category: misc, 34 events)
- **Title:** A chance at peace (text key `STH_situation.49.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_bajoranWormhole_1` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole1.webp))
- **Source file:** `STH_situation_events.txt`

## Description

The Dominion has reached out for historical talks that could secure the future of both Quadrants and bring a period of lengthy peace between the Alpha and Gamma Quadrants.

## Options (1)

1. A chance at peace.

## Option 1 of 1: A chance at peace.

Button text key: `STH_situation.49.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - **Add Trust:**
    - `amount = 150`
    - Who: Event Target:United Federation Of Planets
  - Apply opinion modifier *"opinion_successful_conference"* towards Target "united federation of planets"
  - **Set Truce:**
    - **Target:** event_target:united_federation_of_planets
    - Type: War
- **The owner:**
  - **Add Trust:**
    - `amount = 150`
    - Who: Event Target:The Dominion
  - Apply opinion modifier *"opinion_successful_conference"* towards Target "the dominion"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
