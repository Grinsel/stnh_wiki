# STH_fix.147

- **Type:** Event
- **ID:** `STH_fix.147`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.147](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.147)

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
    - Has Carrier Flag: BarzanII
  - **Create a new species:**
    - Name: Barzan
    - Class: Humanoid
    - Portrait: Barzan
    - Homeworld: THIS
    - Namelist: Barzan
    - **Traits:**
      - Trait: Agrarian
      - Trait: Charismatic
      - Trait: Breathing Apparatus
      - Ideal Planet Class: Class M-P (Polar)
    - **Effect:**
      - Remember this globally as target *"barzanSpecies"*
  - **Create Pop Group:**
    - Species: Event Target:BarzanSpecies
  - **Create Pop Group:**
    - Species: Event Target:BarzanSpecies
  - **Create Pop Group:**
    - Species: Event Target:BarzanSpecies
  - **The owner:**
    - **Change Dominant Species:**
      - Species: Event Target:BarzanSpecies
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Mintaka
  - **Create a new species:**
    - Class: Humanoid
    - Homeworld: THIS
    - Portrait: Mintakan
    - Namelist: Vulcan
    - **Traits:**
      - Trait: Venerable
      - Trait: Strong
      - Trait: Agrarian
      - Ideal Planet Class: Class M-O (Temperate)
    - **Effect:**
      - Remember this globally as target *"mintakanSpecies"*
  - **Create Pop Group:**
    - Species: Event Target:MintakanSpecies
  - **Create Pop Group:**
    - Species: Event Target:MintakanSpecies
  - **Create Pop Group:**
    - Species: Event Target:MintakanSpecies
  - **The owner:**
    - **Change Dominant Species:**
      - Species: Event Target:MintakanSpecies

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
