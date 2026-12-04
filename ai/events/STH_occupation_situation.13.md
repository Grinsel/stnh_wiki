# Cardassian Occupation Begins

- **Type:** Event
- **ID:** `STH_occupation_situation.13`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.13](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Cardassian Occupation Begins (text key `STH_occupation_situation.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Greetings citizens of Bajor, my name is \[bajoran_occupation_prefect.GetName\] and I will be your new Prefect and we want to welcome in a new era of peace and prosperity between our two worlds.

Do not be afraid of the troops landing across the planet, they are here to help rebuild Bajor and ensure our interests are met.

May this be the start of a long and prosperous future for our worlds.

## Trigger Conditions

The event can only fire if:

- Cardassian Bajoran Occupation Available: **yes**
- Bajoran Occupation Can Start Situation: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Bajor
  - Remember this as target *"bajor_target"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Has trait **Cardassian Prefect**
    - Remember this as target *"bajoran_occupation_prefect"*

## Options (3)

1. A resistance must be formed.
2. Bajor will serve Cardassia.
3. A resistance must be formed.

## Option 1 of 3: A resistance must be formed.

Button text key: `STH_occupation_situation.13.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **The capital planet:**
  - Apply modifier **"Occupation Unease"** for 7 years
- **If the following is true:**
  - **None of the following:**
    - **Any Situation:**
      - Is Situation Type: The Occupation of Bajor.
- **Then do:**
  - **Start Situation:**
    - Type: The Occupation of Bajor.
    - **Target:** event_target:bajoran_republic

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1.5`
- **More likely (x1000)** if Global flag *"STH_canon_mode_on"* is set

## Option 2 of 3: Bajor will serve Cardassia.

Button text key: `STH_occupation_situation.13.b`

### Shows if

The option is only shown if:

- Is player-controlled

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **Blocked** if Global flag *"STH_canon_mode_on"* is set

## Option 3 of 3: A resistance must be formed.

Button text key: `STH_occupation_situation.13.a`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- **The capital planet:**
  - Apply modifier **"Occupation Unease"** for 7 years
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
    - **None of the following:**
      - **Any Situation:**
        - Is Situation Type: The Occupation of Bajor.
  - **Start Situation:**
    - Type: The Occupation of Bajor.
    - **Target:** event_target:cardassian_union

## Triggered By (2)

Events that fire this event:

- [The Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) (`STH_occupation_situation.12`) - via option 1 "Order the Occupation of Bajor."
- [`STH_occupation_situation.2003`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.2003.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)
- depth 2: [The Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) (`STH_occupation_situation.12`)
- depth 3: [Cardassian Occupation Begins](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.13.md) (`STH_occupation_situation.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
