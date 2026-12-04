# Massacre on \[bw_massacre_planet.GetName\]

- **Type:** Event
- **ID:** `STH_galactic_war.31`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.31](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Massacre on \[bw_massacre_planet.GetName\] (text key `STH_galactic_war.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ufp_card_war_setlik` ([image](https://www.stnewhorizons.org/pictures/setlik_3.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Reports are coming in from across the remote world of \[bw_massacre_planet.GetName\] the Cardassians have launched an unprovoked and savage attack against this planet, claiming it to be a first strike against our forces. We must send aid to \[bw_massacre_planet.GetName\] as soon as possible and end this massacre against our colonists.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is owned by Target "united federation of planets"
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 1000`
      - **The planet:**
        - Has Carrier Flag: Setlik
    - **Modifier:**
      - `add = 10`
      - Is Ufp Cardassian Border War Planet: **yes**
  - **The planet:**
    - Set Carrier Flag: Bw Massacre Planet
  - Remember this globally as target *"bw_massacre_planet"*
  - **Repeat while:**
    - `count = 7`
    - **Create a new army:**
      - Name: Cardassian Invasion Force
      - Owner: Event Target:Cardassian Union
      - Species: Event Target:CardassianSpecies
      - Type: Assault Army
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random owned fleet:**
    - **Where:**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 5
    - Set Location: Event Target:Bw Massacre Planet
  - **Pick a random owned fleet:**
    - **Where:**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
    - Set Location: Event Target:Bw Massacre Planet
  - **Pick a random owned fleet:**
    - **Where:**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
        - Ship size is **Nor-Class Station**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
    - Set Location: Event Target:Bw Massacre Planet
  - **Pick a random owned fleet:**
    - **Where:**
      - **None of these:**
        - Ship size is **Orbital Cannon**
        - Ship size is **Deep Space Station**
      - Is Fleet Idle: **yes**
      - Ship class is **Military Ship**
      - Num Ships: at least 1
    - Set Location: Event Target:Bw Massacre Planet

## Options (1)

1. A deplorable act of violence.

## Option 1 of 1: A deplorable act of violence.

Button text key: `STH_galactic_war.31.a`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Federation - Cardassian Border Tension.
  - Abort Situation: This

## Triggered By (2)

Events that fire this event:

- [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`) - via option 1 "Prepare for War."
- [`STH_galactic_war.32`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.32.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The final straw](https://www.stnewhorizons.org/ai/events/STH_galactic_war.26.md) (`STH_galactic_war.26`)
- depth 1: [A declaration of War](https://www.stnewhorizons.org/ai/events/STH_galactic_war.27.md) (`STH_galactic_war.27`)
- depth 2: [Massacre on \[bw_massacre_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.31.md) (`STH_galactic_war.31`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
