# STH_vaunakat.1

- **Type:** Event
- **ID:** `STH_vaunakat.1`
- **Listed in:** [Events > STH_vaunakat](https://www.stnewhorizons.org/ai/events/groups/sth-vaunakat.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vaunakat&selectedEvent=STH_vaunakat.1](https://www.stnewhorizons.org/events.html?namespace=STH_vaunakat&selectedEvent=STH_vaunakat.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_vaunakat` (faction: generic, category: misc, 1 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_vaunakat_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"vau_nakat_order"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - **Create a new species:**
    - Name: Drednok
    - Class: DRE
    - Portrait: Drednok
    - Homeworld: Root.Capital Scope
    - Namelist: Pralor
    - **Traits:**
      - Trait: Machine
      - Trait: Enhanced Memory
      - Trait: Drednok Bot
    - **Effect:**
      - Remember this globally as target *"drednokSpecies"*
  - **The capital planet:**
    - **Create Pop Group:**
      - Species: Event Target:DrednokSpecies
    - **Create Pop Group:**
      - Species: Event Target:DrednokSpecies
    - **Create Pop Group:**
      - Species: Event Target:DrednokSpecies
    - **Create Pop Group:**
      - Species: Event Target:DrednokSpecies
  - Set global flag *"vau_nakat_order_human_start"*
  - **Every Owned Ship:**
    - **Where:**
      - Is owned by Target "vau nakat order"
      - **None of these:**
        - Ship size is **Assault Vessel**
        - Ship size is **Destroyer**
        - Ship size is **Assault Vessel**
        - Ship size is **Flagship**
        - Ship size is **Interdictor**
        - Ship class is **Starbase**
        - Ship class is **Science Ship**
        - Ship class is **Construction Ship**
    - Delete Ship: THIS
- **Otherwise:**
  - **Create a new species:**
    - Name: Drednok
    - Class: DRE
    - Portrait: Drednok
    - Homeworld: Root.Capital Scope
    - Namelist: Pralor
    - **Traits:**
      - Trait: Machine
      - Trait: Enhanced Memory
      - Trait: Drednok Bot
    - **Effect:**
      - Remember this globally as target *"drednokSpecies"*
  - **The capital planet:**
    - **Create Pop Group:**
      - Species: Event Target:DrednokSpecies
    - **Create Pop Group:**
      - Species: Event Target:DrednokSpecies
    - **Create Pop Group:**
      - Species: Event Target:DrednokSpecies
    - **Create Pop Group:**
      - Species: Event Target:DrednokSpecies

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Flags set by this event

`vau_nakat_order_human_start`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
