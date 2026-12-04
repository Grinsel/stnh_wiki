# A New Bajoran Prefect

- **Type:** Event
- **ID:** `STH_occupation_situation.16`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.16](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** A New Bajoran Prefect (text key `STH_occupation_situation.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

A list of replacement candidates for the role of the Bajoran Prefect has been made available to Central Command for their approval.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - **None of these:**
      - Leader Class: Scientist
      - Leader flag *"bajoran_occupation_prefect"* is set
      - Has trait **Cardassian Prefect**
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
      - Leader flag *"bajoran_occupation_prefect"* is set
      - Has trait **Cardassian Prefect**
  - Remember this as target *"prefect_candidate_02"*
- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - **None of these:**
      - Leader Class: Scientist
      - Is the same as Target "prefect candidate 01"
      - Is the same as Target "prefect candidate 02"
      - Leader flag *"bajoran_occupation_prefect"* is set
      - Has trait **Cardassian Prefect**
  - Remember this as target *"prefect_candidate_03"*
- **Pick a random owned leader:**
  - **Where:**
    - Is not the ruler
    - **None of these:**
      - Leader Class: Scientist
      - Is the same as Target "prefect candidate 01"
      - Is the same as Target "prefect candidate 02"
      - Is the same as Target "prefect candidate 03"
      - Leader flag *"bajoran_occupation_prefect"* is set
      - Has trait **Cardassian Prefect**
  - Remember this as target *"prefect_candidate_04"*

## Options (4)

1. Appoint \[prefect_candidate_01.GetName\].
2. Appoint \[prefect_candidate_02.GetName\].
3. Appoint \[prefect_candidate_03.GetName\].
4. Appoint \[prefect_candidate_04.GetName\].

## Option 1 of 4: Appoint \[prefect_candidate_01.GetName\].

Button text key: `STH_occupation_situation.11.a`

### Shows if

The option is only shown if:

- Target "prefect candidate 01" exists

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bajoran_occupation_prefect"* is set OR Has trait **Cardassian Prefect**
  - Lose trait: **Cardassian Prefect**
  - Remove leader flag *"bajoran_occupation_prefect"*
- **Target "prefect candidate 01":**
  - Set leader flag *"bajoran_occupation_prefect"*
  - +200 Add Experience
  - Gain trait: **Cardassian Prefect**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Flags set

`bajoran_occupation_prefect`

## Option 2 of 4: Appoint \[prefect_candidate_02.GetName\].

Button text key: `STH_occupation_situation.11.b`

### Shows if

The option is only shown if:

- Target "prefect candidate 02" exists

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bajoran_occupation_prefect"* is set OR Has trait **Cardassian Prefect**
  - Lose trait: **Cardassian Prefect**
  - Remove leader flag *"bajoran_occupation_prefect"*
- **Target "prefect candidate 02":**
  - Set leader flag *"bajoran_occupation_prefect"*
  - +200 Add Experience
  - Gain trait: **Cardassian Prefect**

### Flags set

`bajoran_occupation_prefect`

## Option 3 of 4: Appoint \[prefect_candidate_03.GetName\].

Button text key: `STH_occupation_situation.11.c`

### Shows if

The option is only shown if:

- Target "prefect candidate 03" exists

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bajoran_occupation_prefect"* is set OR Has trait **Cardassian Prefect**
  - Lose trait: **Cardassian Prefect**
  - Remove leader flag *"bajoran_occupation_prefect"*
- **Target "prefect candidate 03":**
  - Set leader flag *"bajoran_occupation_prefect"*
  - +200 Add Experience
  - Gain trait: **Cardassian Prefect**

### Flags set

`bajoran_occupation_prefect`

## Option 4 of 4: Appoint \[prefect_candidate_04.GetName\].

Button text key: `STH_occupation_situation.11.d`

### Shows if

The option is only shown if:

- Target "prefect candidate 04" exists

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"bajoran_occupation_prefect"* is set OR Has trait **Cardassian Prefect**
  - Lose trait: **Cardassian Prefect**
  - Remove leader flag *"bajoran_occupation_prefect"*
- **Target "prefect candidate 04":**
  - Set leader flag *"bajoran_occupation_prefect"*
  - +200 Add Experience
  - Gain trait: **Cardassian Prefect**

### Flags set

`bajoran_occupation_prefect`

## Triggered By (1)

Events that fire this event:

- [Report from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.15.md) (`STH_occupation_situation.15`) - via option 2 "Change Prefect."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Report from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.15.md) (`STH_occupation_situation.15`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Report from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.15.md) (`STH_occupation_situation.15`)
- depth 1: [A New Bajoran Prefect](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.16.md) (`STH_occupation_situation.16`) <- **this event**
- depth 1: [Harvest Resources](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.17.md) (`STH_occupation_situation.17`)
- depth 2: [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.18.md) (`STH_occupation_situation.18`)
- depth 3: [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.19.md) (`STH_occupation_situation.19`)
- depth 3: [STH_occupation_situation.20.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.20.md) (`STH_occupation_situation.20`)
- depth 3: [STH_occupation_situation.21.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.21.md) (`STH_occupation_situation.21`)

## Flags set by this event

`bajoran_occupation_prefect`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
