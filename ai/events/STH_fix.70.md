# STH_fix.70

- **Type:** Event
- **ID:** `STH_fix.70`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.70](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.70)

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
    - Has Carrier Flag: Planet Mizar
  - Change Pc: Class M-P (Polar)
  - Apply modifier **"Class M (Tundra)"** for -1 days
  - **Create a new species:**
    - Name: Mizarian
    - Class: MIZ
    - Portrait: Mizarian
    - Homeworld: THIS
    - Namelist: Mizarian
    - **Traits:**
      - Trait: Agrarian
      - Trait: Thrifty
      - Trait: Extreme Pacifism
      - Ideal Planet Class: Class M-P (Polar)
  - **Last Created Species:**
    - Remember this globally as target *"mizarSpecies"*
  - **Create a new country:**
    - Name: The Mizar Peace Council
    - **Civics:**
      - Civic: Opportunistic Traders
      - Civic: The Art of the Surrender
    - Authority: Democratic
    - Species: Event Target:MizarSpecies
    - Origin: Galactic Explorers
    - **Ethos:**
      - Ethic: Egalitarian
      - Ethic: Fanatic Pacifist
    - Type: Warp Capable
    - **Flag:**
      - **Icon:**
        - Category: Trek
        - File: Mizar.Dds
      - **Background:**
        - Category: Backgrounds
        - File: Circle Tall.Dds
      - **Colors:**
        - customcolor1515
        - customcolor1693
        - null
        - null
    - **Effect:**
      - Set Graphical Culture: Industrial 01
      - Set country flag *"warpcapable_age"*
      - Set country flag *"mizar_council_of_peace"*
      - Set Pre Ftl Age: Warp-capable Age
      - Remember this globally as target *"mizar_council_of_peace"*
  - Transfer ownership to: Target "mizar council of peace"
  - **Create a new fleet:**
    - Name: Space Station
    - **Effect:**
      - Transfer ownership to: Target "mizar council of peace"
      - **Create a new ship:**
        - Name: Space Station
        - Design: NAME Space Station
      - Set Location: Previous
  - **Generate Starting Pops:**
    - +5500 Pops Species 1
    - Pops Ethic 1: Pacifist
  - Build: **Regional Capitals**
  - Build: **Basic Factories**
  - Rename to **"Mizar III"**

## Flags set by this event

`mizar_council_of_peace`, `warpcapable_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
