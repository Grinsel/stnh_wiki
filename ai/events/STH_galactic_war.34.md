# Peace Achieved

- **Type:** Event
- **ID:** `STH_galactic_war.34`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.34](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.34)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Peace Achieved (text key `STH_galactic_war.34.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Greetings, \[root.owner.GetRulerName\] from across the border, this tension along our borders has gone on for far too long. It does neither of us any good to be at this heightened state of alert for such a long period.

We propose a peace deal to end this conflict.

## Options (1)

1. We accept these terms.

## Option 1 of 1: We accept these terms.

Button text key: `STH_galactic_war.33.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Apply opinion modifier *"opinion_successful_conference"* towards Target "cardassian union"
  - **Add Trust:**
    - `amount = 100`
    - Who: Event Target:Cardassian Union
  - **Set Truce:**
    - **Target:** event_target:cardassian_union
    - Type: War
- **The owner:**
  - **Add Trust:**
    - `amount = 100`
    - Who: Event Target:United Federation Of Planets
  - Apply opinion modifier *"opinion_successful_conference"* towards Target "united federation of planets"

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
