# Sabotage Operation

- **Type:** Event
- **ID:** `STH_galactic_war.15`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.15](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.15)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Sabotage Operation (text key `STH_galactic_war.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

It appears the Federation may have gotten wind of our plans and have cancelled their conference, but all is not lost as our agents were able to infiltrate one of their starbases on the border of Cardassian space and destroy one of their starbase facilities orbitting \[bw_ufp_planet_target_01.GetName\], this will cause them a significant impact in any operations they maybe running against us in this system.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - **Pick a random owned planet:**
    - **Where:**
      - Is Ufp Cardassian Border War Planet: **yes**
    - Remember this as target *"bw_ufp_planet_target_01"*
    - **The planet:**
      - Set planet flag *"bw_ufp_planet_target_01"* (30 days)
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Federation - Cardassian Border Tension.
    - Set Situation Locked: **no**

## Options (1)

1. Excellent work.

## Option 1 of 1: Excellent work.

Button text key: `STH_galactic_war.15.a`

### Effects

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Bw Ufp Planet Target 01
  - **The owner:**
    - Trigger event [STH_galactic_war.16](https://www.stnewhorizons.org/ai/events/STH_galactic_war.16.md) after 2 days (random delay up to 1 days)
  - **The star system:**
    - **Starbase:**
      - **Remove Random Starbase Module:**
        - Type: Shipyard
        - `count = 1`

### Triggers events

- [Starbase over \[bw_ufp_planet_target_02.GetName\] sabotaged!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.16.md) (`STH_galactic_war.16`)

## Triggered By (1)

Events that fire this event:

- [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`) - via option 3 "This is not in our interests."

## Triggers (1)

Events this event fires:

- [Starbase over \[bw_ufp_planet_target_02.GetName\] sabotaged!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.16.md) (`STH_galactic_war.16`) - from option 1

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)
- depth 3: [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)
- depth 4: [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`)
- depth 5: [Sabotage Operation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.15.md) (`STH_galactic_war.15`) <- **this event**

## Flags set by this event

`bw_ufp_planet_target_01`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
