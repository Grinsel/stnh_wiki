# STH_galactic_war.13

- **Type:** Event
- **ID:** `STH_galactic_war.13`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.13](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_galactic_war_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - Trigger event [STH_galactic_war.16](https://www.stnewhorizons.org/ai/events/STH_galactic_war.16.md) after 10 days (random delay up to 5 days)
    - **Pick a random owned planet:**
      - **Where:**
        - Is a colony
        - Is not the capital
      - **Weights:**
        - `base = 1`
        - **Modifier:**
          - `factor = 100000`
          - Is Ufp Cardassian Border War Planet: **yes**
      - **The planet:**
        - Set Carrier Flag: Cardassian Federation Border War Bombing Planet
      - Remember this globally as target *"cardassian_federation_border_war_bombing_planet"*
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Trigger event [STH_galactic_war.14](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) after 10 days (random delay up to 5 days)

## Triggered By (1)

Events that fire this event:

- [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`) - via option 1 "Plan a small operation.", option 2 "Plan a medium operation.", option 3 "Plan a large operation.", option 4 "Plan an operation."

## Triggers (2)

Events this event fires:

- [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`) - from the event's own effects (not a specific option)
- [Starbase over \[bw_ufp_planet_target_02.GetName\] sabotaged!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.16.md) (`STH_galactic_war.16`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)
- depth 3: [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
