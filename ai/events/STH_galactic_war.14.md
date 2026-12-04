# Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit

- **Type:** Event
- **ID:** `STH_galactic_war.14`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.14](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit (text key `STH_galactic_war.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationCouncil2` ([image](https://www.stnewhorizons.org/pictures/federationCouncil2.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

As part of our drive for continued peace and in the spirit of further coperation our diplomatic corp has arrange a conference with \[cardassian_federation_border_war_neighbour.GetName\] on \[cardassian_federation_border_war_bombing_planet.GetName\] . Starfleet is requested to dispatch a ship and crew to help facilitate the conference.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
    - Is not the capital
  - **The planet:**
    - Set Carrier Flag: Cardassian Federation Border War Bombing Planet
  - Remember this globally as target *"cardassian_federation_border_war_bombing_planet"*
- **Random Relation:**
  - **Where:**
    - **None of these:**
      - Country flag *"cardassian_union"* is set
      - Is independent
      - Is a normal country
  - Set country flag *"cardassian_federation_border_war_neighbour"*
  - Remember this globally as target *"cardassian_federation_border_war_neighbour"*

## Options (3)

1. Proceed with the plans.
2. Proceed with the plans.
3. This is not in our interests.

## Option 1 of 3: Proceed with the plans.

Button text key: `STH_galactic_war.14.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Gain Unity +150, Influence +100
- **Enable special project:**
  - Name: Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit
  - Location: Event Target:Cardassian Federation Border War Bombing Planet
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Federation - Cardassian Border Tension.
  - Set Situation Locked: **yes**
- Apply opinion modifier *"opinion_common_ground"* towards Target "cardassian federation border war neighbour"
- **Target "cardassian federation border war neighbour":**
  - Apply opinion modifier *"opinion_common_ground"* towards Target "united federation of planets"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 2 of 3: Proceed with the plans.

Button text key: `STH_galactic_war.14.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Gain Unity +150, Influence +100
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_galactic_war.17](https://www.stnewhorizons.org/ai/events/STH_galactic_war.17.md) after 10 days (random delay up to 2 days)
- Apply opinion modifier *"opinion_common_ground"* towards Target "cardassian federation border war neighbour"
- **Target "cardassian federation border war neighbour":**
  - Apply opinion modifier *"opinion_common_ground"* towards Target "united federation of planets"

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_galactic_war.17.md) (`STH_galactic_war.17`)

## Option 3 of 3: This is not in our interests.

Button text key: `STH_galactic_war.14.b`

### Effects

- Gain Unity -150, Influence -100
- Apply opinion modifier *"opinion_insult"* towards Target "cardassian federation border war neighbour"
- **Target "cardassian federation border war neighbour":**
  - Apply opinion modifier *"opinion_common_ground"* towards Target "united federation of planets"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Trigger event [STH_galactic_war.15](https://www.stnewhorizons.org/ai/events/STH_galactic_war.15.md) after 10 days (random delay up to 5 days)
    - **Random Situation:**
      - **Where:**
        - Is Situation Type: Federation - Cardassian Border Tension.
      - Set Situation Locked: **no**

### Triggers events

- [Sabotage Operation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.15.md) (`STH_galactic_war.15`)

## Triggered By (1)

Events that fire this event:

- [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Sabotage Operation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.15.md) (`STH_galactic_war.15`) - from option 3
- [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_galactic_war.17.md) (`STH_galactic_war.17`) - from option 2

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)
- depth 3: [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)
- depth 4: [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`) <- **this event**

## Flags set by this event

`cardassian_federation_border_war_neighbour`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
