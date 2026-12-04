# sth_start.1004

- **Type:** Event
- **ID:** `sth_start.1004`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1004](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.1004)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"q_continuum_start"*
- **Create a new species:**
  - Name: Q
  - Class: TREKHEROES
  - Portrait: Human
  - Traits:
- **Last Created Species:**
  - Remember this globally as target *"qSpecies"*
- **Create a new country:**
  - Name: Q Continuum
  - Type: Q Continuum
  - Authority: Agency
  - Species: Event Target:QSpecies
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: Q Continuum.Dds
    - **Background:**
      - Category: Backgrounds
      - File: 00 Solid.Dds
    - **Colors:**
      - red
      - red
      - null
      - null
  - Ethos: Root
  - Ignore Initial Colony Error: **yes**
  - Auto Delete: **no**
  - **Effect:**
    - Remember this globally as target *"q_continuum"*
    - Set country flag *"q_continuum"*
    - Establish Communications No Message: Event Target:Q Continuum Start
    - **If the following is true:**
      - Is Tng Era: **yes**
      - Has Tng Era Mirror Scenario: **no**
    - **Then do:**
      - **Create a new leader:**
        - Class: Official
        - Species: Event Target:HumanSpecies
        - Name: Q
        - Gender: Male
        - +55 Set Age
        - +1 Skill
        - **Effect:**
          - Change Leader Portrait: CharQTNG
          - Set leader flag *"fixPortrait"*
          - Set leader flag *"the_q"*
    - **If the following is true:**
      - Has Tng Era Mirror Scenario: **yes**
    - **Then do:**
      - **Create a new leader:**
        - Class: Official
        - Species: Event Target:HumanSpecies
        - Name: Q
        - Gender: Male
        - +55 Set Age
        - +1 Skill
        - **Effect:**
          - Change Leader Portrait: CharQMUTNG
          - Set leader flag *"fixPortrait"*
          - Set leader flag *"the_q"*
    - **Otherwise:**
      - **Create a new leader:**
        - Class: Official
        - Species: Event Target:HumanSpecies
        - Name: Q
        - Gender: Male
        - +55 Set Age
        - +1 Skill
        - **Effect:**
          - Change Leader Portrait: CharQ
          - Set leader flag *"fixPortrait"*
          - Set leader flag *"the_q"*
    - Assign leader: Target "the q"
- **Every Playable Country:**
  - Establish Communications No Message: Event Target:Q Continuum

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_press_begin`

## Flags set by this event

`fixPortrait`, `q_continuum`, `the_q`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
