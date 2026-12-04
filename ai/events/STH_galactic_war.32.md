# STH_galactic_war.32

- **Type:** Event
- **ID:** `STH_galactic_war.32`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.32](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.32)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_galactic_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Add Casus Belli:**
    - Type: Cb Border Conflict Attacker
    - Who: Event Target:United Federation Of Planets
    - `days = 360`
  - **Declare War:**
    - **Target:** event_target:united_federation_of_planets
    - Attacker War Goal: Border War
    - Name: Cardassian-Federation Border War
- **The owner:**
  - ***Behind the scenes:***
    - **For every country:**
      - **Where:**
        - Has communications with Target "united federation of planets"
        - **None of these:**
          - Is the same as Target "united federation of planets"
      - Trigger event [STH_galactic_war.28](https://www.stnewhorizons.org/ai/events/STH_galactic_war.28.md)
    - **If the following is true:**
      - **For any country where:**
        - Country flag *"cardassian_union"* is set
        - Is AI-controlled
    - **Then do:**
      - Trigger event [STH_galactic_war.31](https://www.stnewhorizons.org/ai/events/STH_galactic_war.31.md)

## Triggers (2)

Events this event fires:

- [War between Cardassia and the Federation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.28.md) (`STH_galactic_war.28`) - from the event's own effects (not a specific option)
- [Massacre on \[bw_massacre_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.31.md) (`STH_galactic_war.31`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`)
- depth 1: [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`)
- depth 2: [War between Cardassia and the Federation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.28.md) (`STH_galactic_war.28`)
- depth 3: [`STH_galactic_war.32`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.32.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
