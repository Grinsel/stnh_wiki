# STH_fix.67

- **Type:** Event
- **ID:** `STH_fix.67`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.67](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.67)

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
    - Has Carrier Flag: Sth Pcm
  - **Create a new species:**
    - Class: Humanoid
    - Portrait: Axanari
    - Homeworld: THIS
    - **Traits:**
      - Trait: Random Traits
      - Ideal Planet Class: Class M-O (Temperate)
  - **Last Created Species:**
    - Remember this globally as target *"axanariSpecies"*
  - **Create a new country:**
    - Name: Republic Of Axanar
    - **Civics:**
      - Civic: Increasing Urbanization
      - Civic: Atmospheric Pollution
    - Origin: Militaristic
    - Authority: Democratic
    - Species: Event Target:AxanariSpecies
    - Ethos:
    - Type: Static Primitive
    - **Effect:**
      - Set Graphical Culture: Industrial 01
      - Set country flag *"republic_of_axanar"*
      - Set country flag *"sth_uses_plasma_weapons"*
      - Set country flag *"warpcapable_age"*
      - Set Pre Ftl Age: Warp-capable Age
      - Remember this globally as target *"republic_of_axanar"*
  - Transfer ownership to: Target "republic of axanar"
  - **Create a new fleet:**
    - Name: Space Station
    - **Effect:**
      - Transfer ownership to: Target "republic of axanar"
      - **Create a new ship:**
        - Name: Space Station
        - Design: NAME Space Station
      - Set Location: Previous
  - **Generate Starting Pops:**
    - +5500 Pops Species 1
    - Pops Ethic 1: Authoritarian
  - Build: **Regional Capitals**
  - Build: **Basic Factories**
  - Rename to **"Axanar"**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Coridan Planet
  - **Create a new species:**
    - Class: Humanoid
    - Homeworld: THIS
    - Namelist: Coridian
    - **Traits:**
      - Trait: Sedentary
      - Trait: Industrious
      - Ideal Planet Class: Class M-H (Torrid)
  - **Last Created Species:**
    - Remember this globally as target *"coridanSpecies"*
  - **Create a new country:**
    - Name: People's Republic of Coridan
    - **Civics:**
      - Civic: Increasing Urbanization
      - Civic: Atmospheric Pollution
    - Authority: Oligarchic
    - Origin: Habitual Origins
    - Species: Last Created Species
    - Name List: Coridian
    - Ethos:
    - Type: Static Primitive
  - **The newly created country:**
    - Set Graphical Culture: Industrial 01
    - Set country flag *"warpcapable_age"*
    - Set Pre Ftl Age: Warp-capable Age
    - Set country flag *"coridian_alliance"*
    - Remember this globally as target *"coridian_alliance"*
  - Transfer ownership to: Target "coridian alliance"
  - **Create a new fleet:**
    - Name: Space Station
    - **Effect:**
      - Transfer ownership to: Target "coridian alliance"
      - **Create a new ship:**
        - Name: Space Station
        - Design: NAME Space Station
      - Set Location: Previous
  - **Generate Starting Pops:**
    - +5500 Pops Species 1
    - Pops Ethic 1: Authoritarian
  - Build: **Regional Capitals**
  - Build: **Basic Factories**
  - Rename to **"Coridan Prime"**

## Flags set by this event

`coridian_alliance`, `republic_of_axanar`, `sth_uses_plasma_weapons`, `warpcapable_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
