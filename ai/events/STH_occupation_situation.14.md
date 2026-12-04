# A New Bajoran Prefect

- **Type:** Event
- **ID:** `STH_occupation_situation.14`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.14](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** A New Bajoran Prefect (text key `STH_occupation_situation.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajor_occupation` ([image](https://www.stnewhorizons.org/pictures/bajor_occupation.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

The time has come to assign a new Prefect to oversee the Bajoran Occupation.

A list of candidates has been put forward and one mus be selected to continue our interests on Bajor.

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Leader flag *"bajoran_occupation_prefect"* is set OR Has trait **Cardassian Prefect**
- Country flag *"cardassian_union"* is set
- **For any subject where:**
  - Country flag *"bajoran_republic"* is set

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

- **Target "prefect candidate 04":**
  - Set leader flag *"bajoran_occupation_prefect"*
  - +200 Add Experience
  - Gain trait: **Cardassian Prefect**

### Flags set

`bajoran_occupation_prefect`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`
- `on_leader_fired`

## Flags set by this event

`bajoran_occupation_prefect`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
