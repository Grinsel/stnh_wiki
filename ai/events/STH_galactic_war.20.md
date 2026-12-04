# Healthcare Emergency declared on \[border_war_plague_planet.GetName\]

- **Type:** Event
- **ID:** `STH_galactic_war.20`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.20](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Healthcare Emergency declared on \[border_war_plague_planet.GetName\] (text key `STH_galactic_war.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_virus1` ([image](https://www.stnewhorizons.org/pictures/virus1.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

An outbreak of the Tanerian Plague has been reported on \[border_war_plague_planet.GetName\] in the \[border_war_plague_planet.Solar_System.GetName\] system.

While the local quarantine has so far succeeded in containing the infection within a handful of settlements on the planet, it may soon spread if untreated.

Authorities on \[border_war_plague_planet.GetName\] have requested the dispatch of a medical team to the planet immediately.

## Trigger Conditions

The event can only fire if:

- **Any Situation:**
  - Is Situation Type: Federation - Cardassian Border Tension.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 100`
      - Is Ufp Cardassian Border War Planet: **yes**
    - **Modifier:**
      - `factor = 5`
      - **The planet:**
        - Has Carrier Flag: Planet Trill
    - **Modifier:**
      - `factor = 5`
      - **The planet:**
        - Has Carrier Flag: Planet Betazed
    - **Modifier:**
      - `factor = 5`
      - **The planet:**
        - Has Carrier Flag: Altamid Panet
  - **The planet:**
    - Set Carrier Flag: Border War Plague Planet
  - Remember this as target *"border_war_plague_planet"*

## Options (2)

1. Send aid.
2. Send aid.

## Option 1 of 2: Send aid.

Button text key: `STH_galactic_war.20.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Tanerian Plague outbreak on \[border_war_plague_planet.GetName\]
  - Location: Event Target:Border War Plague Planet
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Federation - Cardassian Border Tension.
  - Set Situation Locked: **yes**

## Option 2 of 2: Send aid.

Button text key: `STH_galactic_war.20.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Federation - Cardassian Border Tension.
  - Set Situation Locked: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_galactic_war.22](https://www.stnewhorizons.org/ai/events/STH_galactic_war.22.md) after 7 days

### Triggers events

- [\[cardassia_ufp_border_ship_violation.GetName\] destroyed whilst on humanitarian mission](https://www.stnewhorizons.org/ai/events/STH_galactic_war.22.md) (`STH_galactic_war.22`)

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_galactic_war.19.md) (`STH_galactic_war.19`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [\[cardassia_ufp_border_ship_violation.GetName\] destroyed whilst on humanitarian mission](https://www.stnewhorizons.org/ai/events/STH_galactic_war.22.md) (`STH_galactic_war.22`) - from option 2

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)
- depth 3: [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)
- depth 4: [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_galactic_war.17.md) (`STH_galactic_war.17`)
- depth 6: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) (`STH_galactic_war.18`)
- depth 7: [Incoming Transmission from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_galactic_war.19.md) (`STH_galactic_war.19`)
- depth 8: [Healthcare Emergency declared on \[border_war_plague_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_galactic_war.20.md) (`STH_galactic_war.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
