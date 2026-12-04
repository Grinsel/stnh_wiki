# STH_klingon_flavour.1000

- **Type:** Event
- **ID:** `STH_klingon_flavour.1000`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.1000](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_klingon_flavour_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"hurq_stagnancy"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "klingonSpecies" exists
- **Then do:**
  - **Create a new species:**
    - Name: Klingon
    - Namelist: Klingon
    - Class: Humanoid
    - Portrait: Klingon
    - Homeworld: Root.Capital Scope
    - **Traits:**
      - Trait: Trained Warriors
      - Trait: Communal
      - Trait: Stubborn
      - Ideal Planet Class: Class M-O (Temperate)
    - **Effect:**
      - Set species flag *"strong_species"*
      - Set species flag *"klingon_species"*
  - **Last Created Species:**
    - Remember this globally as target *"klingonSpecies"*
- **For every owned planet:**
  - **Where:**
    - Is the capital world
  - **Create Pop Group:**
    - Species: Event Target:KlingonSpecies
    - `size = 1000`
    - **Effect:**
      - Set Pop Group Flag: Init Spawn
- **Target "klingonSpecies":**
  - **Set Citizenship Type:**
    - Empire: Root
    - Type: Slaves
    - Cooldown: **no**
  - **Set Living Standard:**
    - Empire: Root
    - Type: Basic Subsistence
    - Cooldown: **no**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_game_start_country`

## Flags set by this event

`klingon_species`, `strong_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
