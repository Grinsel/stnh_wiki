# A Prefect for Bajor

- **Type:** Event
- **ID:** `STH_occupation_situation.11`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.11](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** A Prefect for Bajor (text key `STH_occupation_situation.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The people of Bajor are in dire need of the firm supportive hands that we can offer and their backwater beliefs and outlook cries out for the appointment of a Prefect.

A number of standout candidates have put themselves forward for the role, which we may now appoint to secure our interests on Bajor.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"STH_occupation_situation_prefect_cooldown"* is set
- Cardassian Bajoran Occupation Available: **yes**
- Bajoran Occupation Can Start Situation: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - **Not:** Leader Class: Scientist
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 1000`
      - Leader flag *"dukat"* is set
  - Remember this as target *"prefect_candidate_01"*
- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - **None of these:**
      - Leader Class: Scientist
      - Is the same as Target "prefect candidate 01"
  - Remember this as target *"prefect_candidate_02"*
- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - **None of these:**
      - Leader Class: Scientist
      - Is the same as Target "prefect candidate 01"
      - Is the same as Target "prefect candidate 02"
  - Remember this as target *"prefect_candidate_03"*
- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - **None of these:**
      - Leader Class: Scientist
      - Is the same as Target "prefect candidate 01"
      - Is the same as Target "prefect candidate 02"
      - Is the same as Target "prefect candidate 03"
  - Remember this as target *"prefect_candidate_04"*

## Options (5)

1. Appoint \[prefect_candidate_01.GetName\].
2. Appoint \[prefect_candidate_02.GetName\].
3. Appoint \[prefect_candidate_03.GetName\].
4. Appoint \[prefect_candidate_04.GetName\].
5. Back.

## Option 1 of 5: Appoint \[prefect_candidate_01.GetName\].

Button text key: `STH_occupation_situation.11.a`

### Shows if

The option is only shown if:

- Target "prefect candidate 01" exists

### Effects

- **Target "prefect candidate 01":**
  - Set leader flag *"bajoran_occupation_prefect"*
  - +200 Add Experience
  - Gain trait: **Cardassian Prefect**
- Set country flag *"STH_occupation_situation_prefect_cooldown"* (600 days)
- Trigger event [STH_occupation_situation.12](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) after 2 days

### Triggers events

- [The Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) (`STH_occupation_situation.12`)

### Flags set

`bajoran_occupation_prefect`, `STH_occupation_situation_prefect_cooldown`

## Option 2 of 5: Appoint \[prefect_candidate_02.GetName\].

Button text key: `STH_occupation_situation.11.b`

### Shows if

The option is only shown if:

- Target "prefect candidate 02" exists

### Effects

- **Target "prefect candidate 02":**
  - Set leader flag *"bajoran_occupation_prefect"*
  - +200 Add Experience
  - Gain trait: **Cardassian Prefect**
- Set country flag *"STH_occupation_situation_prefect_cooldown"* (600 days)
- Trigger event [STH_occupation_situation.12](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) after 2 days

### Triggers events

- [The Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) (`STH_occupation_situation.12`)

### Flags set

`bajoran_occupation_prefect`, `STH_occupation_situation_prefect_cooldown`

## Option 3 of 5: Appoint \[prefect_candidate_03.GetName\].

Button text key: `STH_occupation_situation.11.c`

### Shows if

The option is only shown if:

- Target "prefect candidate 03" exists

### Effects

- **Target "prefect candidate 03":**
  - Set leader flag *"bajoran_occupation_prefect"*
  - +200 Add Experience
  - Gain trait: **Cardassian Prefect**
- Set country flag *"STH_occupation_situation_prefect_cooldown"* (600 days)
- Trigger event [STH_occupation_situation.12](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) after 2 days

### Triggers events

- [The Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) (`STH_occupation_situation.12`)

### Flags set

`bajoran_occupation_prefect`, `STH_occupation_situation_prefect_cooldown`

## Option 4 of 5: Appoint \[prefect_candidate_04.GetName\].

Button text key: `STH_occupation_situation.11.d`

### Shows if

The option is only shown if:

- Target "prefect candidate 04" exists

### Effects

- **Target "prefect candidate 04":**
  - Set leader flag *"bajoran_occupation_prefect"*
  - +200 Add Experience
  - Gain trait: **Cardassian Prefect**
- Set country flag *"STH_occupation_situation_prefect_cooldown"* (600 days)
- Trigger event [STH_occupation_situation.12](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) after 2 days

### Triggers events

- [The Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) (`STH_occupation_situation.12`)

### Flags set

`bajoran_occupation_prefect`, `STH_occupation_situation_prefect_cooldown`

## Option 5 of 5: Back.

Button text key: `STH_bajoran_mechanics.102.d`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_occupation_situation.11](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Triggers events

- [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`)

## Triggered By (5)

Events that fire this event:

- [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`) - via option 1 "Send in an occupation force."
- [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.7.md) (`STH_occupation_situation.7`) - via option 1 "Construct Terok Nor."
- [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`) - via option 5 "Back."
- [Bajor belongs to us](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.1000.md) (`STH_occupation_situation.1000`) - via option 1 "Declare War on the Bajoran Republic."
- [`STH_occupation_situation.2000`](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.2000.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`) - from option 5
- [The Occupation](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.12.md) (`STH_occupation_situation.12`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 65 events linked by triggering. Chain start: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to put the Bajoran's to Work](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.3.md) (`STH_occupation_situation.3`)
- depth 1: [A Prefect for Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.11.md) (`STH_occupation_situation.11`) <- **this event**

## Flags set by this event

`bajoran_occupation_prefect`, `STH_occupation_situation_prefect_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
