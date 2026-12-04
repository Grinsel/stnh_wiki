# STH_fix.103

- **Type:** Event
- **ID:** `STH_fix.103`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.103](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_fix` (faction: generic, category: misc, 241 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_fixes.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Evora
  - **Create a new species:**
    - Name: Evora
    - Class: Humanoid
    - Portrait: Evora
    - Homeworld: THIS
    - Namelist: MAM3
    - **Traits:**
      - Trait: Agrarian
      - Trait: Slow Breeders
      - Trait: Traditional
      - Ideal Planet Class: Class M-O (Temperate)
  - **Last Created Species:**
    - Remember this globally as target *"evoraSpecies"*
  - **Create a new country:**
    - Name: Evora Regency
    - **Civics:**
      - Civic: Environmentalist
      - Civic: Agrarian Idyll
    - Authority: Democratic
    - Species: Event Target:EvoraSpecies
    - Origin: Habitual Origins
    - **Ethos:**
      - Ethic: Egalitarian
      - Ethic: Pacifist
    - Type: Primitive
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Kressari.Dds
      - **Background:**
        - Category: Backgrounds
        - File: 00 Solid.Dds
      - **Colors:**
        - customcolor376
        - customcolor1693
        - null
        - null
    - **Effect:**
      - Set Graphical Culture: Industrial 01
      - Set country flag *"early_space_age"*
      - Set country flag *"evora_regency"*
      - Set Pre Ftl Age: Early Space Age
      - Remember this globally as target *"evora_regency"*
  - Transfer ownership to: Target "evora regency"
  - **Create Pop Group:**
    - Species: Event Target:EvoraSpecies
  - **Create Pop Group:**
    - Species: Event Target:EvoraSpecies
  - **Create Pop Group:**
    - Species: Event Target:EvoraSpecies

## Flags set by this event

`early_space_age`, `evora_regency`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
