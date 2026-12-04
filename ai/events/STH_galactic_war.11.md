# Federation-Cardassian Border Tension

- **Type:** Event
- **ID:** `STH_galactic_war.11`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.11](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Federation-Cardassian Border Tension (text key `STH_galactic_war.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassiaPrime` ([image](https://www.stnewhorizons.org/pictures/cardassiaPrime.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

After years of over zealous expansion those soft-skinned fools in the United Federation of Planets have finally pushed and bullied themselves into a position that puts them in contact with our borders, colonising several worlds that by rights should belong to us.

Many senior figures back on Cardassia Prime believe we have been too passive for too long, whilst this Federation clearly builds up a military presence along our borders and within striking distance of our worlds.

## Trigger Conditions

The event can only fire if:

- Are Story Events Allowed: **yes**
- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: at least 185
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: at least 46
- Country flag *"cardassian_union"* is set
- **Not:** Country flag *"cardassian_federation_border_war_reject"* is set
- **For any rival where:**
  - Country flag *"united_federation_of_planets"* is set
  - **None of these:**
    - Is In Federation With: Root
    - Has Defensive Pact: Root
    - Has Overlord: Root

## Options (3)

1. It is time we acted.
2. We should review this decision in a year.
3. A war is not in our interests.

## Option 1 of 3: It is time we acted.

Button text key: `STH_galactic_war.11.a`

### Effects

- Set country flag *"cardassian_federation_border_war_start"*
- Trigger event [STH_galactic_war.12](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) after 60 days (random delay up to 40 days)
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Set country flag *"cardassian_federation_border_war_start"*
- ***Behind the scenes:***
  - **If the following is true:**
    - **For any country where:**
      - Country flag *"cardassian_union"* is set
      - Is player-controlled
  - **Then do:**
    - **Start Situation:**
      - Type: Federation - Cardassian Border Tension.
      - **Target:** root
      - **Effect:**
        - Remember this globally as target *"situation_federation_cardassian_border_situation"*
  - **Otherwise:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"united_federation_of_planets"* is set
      - **Start Situation:**
        - Type: Federation - Cardassian Border Tension.
        - **Target:** root
        - **Effect:**
          - Remember this globally as target *"situation_federation_cardassian_border_situation"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`
- **More likely (x1000)** if Global flag *"galactic_war_YES"* is set
- **More likely (x1000)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)

### Flags set

`cardassian_federation_border_war_start`

## Option 2 of 3: We should review this decision in a year.

Button text key: `STH_galactic_war.11.b`

### Effects

- Trigger event [STH_galactic_war.11](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) after 360 days (random delay up to 10 days)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

### Triggers events

- [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)

## Option 3 of 3: A war is not in our interests.

Button text key: `STH_galactic_war.11.c`

### Effects

- Set country flag *"cardassian_federation_border_war_reject"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Set country flag *"cardassian_federation_border_war_reject"*

### Flags set

`cardassian_federation_border_war_reject`

## Triggered By (2)

Events that fire this event:

- [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md) - via its own effects (not a specific option)
- [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`) - via option 2 "We should review this decision in a year."

## Triggers (2)

Events this event fires:

- [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`) - from option 2
- [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`) - from option 1

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`) <- **this event**

## Flags set by this event

`cardassian_federation_border_war_reject`, `cardassian_federation_border_war_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
