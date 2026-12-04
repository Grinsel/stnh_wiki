# STH_fix.260

- **Type:** Event
- **ID:** `STH_fix.260`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.260](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.260)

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

- **If the following is true:**
  - **Any one of:**
    - **Not:** Target "tholianSpecies" exists
    - **Target "tholianSpecies":**
      - **Any one of:**
        - Has trait **Organic**
        - Has trait **Conformists**
        - **Not:** Has trait **Naturally Grown Structures**
- **Then do:**
  - **Create a new species:**
    - Name: Tholian
    - Class: Crystalline
    - Portrait: Tholian
    - Namelist: Tholian
    - **Traits:**
      - Trait: Crystalline Lifeform
      - Trait: Naturally Grown Structures
      - Trait: Natural Physicists
      - Ideal Planet Class: Class Y (Demon)
    - **Effect:**
      - Remember this globally as target *"tholianSpecies"*
      - Set species flag *"crystal_species"*
      - Set species flag *"tholian_species"*
      - Remove Species Flag: Organic Species
- **For every country:**
  - **Where:**
    - **Any one of:**
      - **Owner Species:**
        - Species class is **Crystalline**
      - **Any Owned Pop Group:**
        - **The species:**
          - Species class is **Crystalline**
  - **If the following is true:**
    - **Owner Species:**
      - Species class is **Crystalline**
  - **Then do:**
    - **Change Dominant Species:**
      - Species: Event Target:TholianSpecies
  - **Every Owned Pop Group:**
    - **Where:**
      - **The species:**
        - Species class is **Crystalline**
      - **Not:** Is the same species as Target "tholianSpecies"
    - Change Species: Event Target:TholianSpecies
- **Every Galaxy Species:**
  - **Where:**
    - Species class is **Crystalline**
  - Remove Species Flag: Organic Species
  - Set species flag *"crystal_species"*
  - Set species flag *"tholian_species"*

## Flags set by this event

`crystal_species`, `tholian_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
