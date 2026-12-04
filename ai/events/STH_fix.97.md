# STH_fix.97

- **Type:** Event
- **ID:** `STH_fix.97`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.97](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.97)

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
    - Has Carrier Flag: Risa Pleasureworld
  - Remove All Buildings: **yes**
  - Remove All Districts: **yes**
  - **Create a new species:**
    - Class: Humanoid
    - Homeworld: THIS
    - Namelist: Risan
    - Portrait: Risian
    - **Traits:**
      - Trait: Docile
      - Trait: Communal
      - Trait: Charismatic
      - Ideal Planet Class: Class M-O (Temperate)
  - **Last Created Species:**
    - Remember this globally as target *"risanSpecies"*
  - **Create a new country:**
    - Name: Risa Hedony
    - **Civics:**
      - Civic: Increasing Urbanization
      - Civic: Artist Collective
    - Authority: Democratic
    - Name List: Risan
    - Origin: Habitual Origins
    - Species: Event Target:RisanSpecies
    - **Ethos:**
      - Ethic: Pacifist
      - Ethic: Fanatic Egalitarian
    - **Effect:**
      - Set country flag *"risian_hedony"*
      - Remember this globally as target *"risian_hedony"*
    - Type: Warp Capable
  - **The newly created country:**
    - Set Graphical Culture: Industrial 01
    - Set country flag *"warpcapable_age"*
    - Set Pre Ftl Age: Warp-capable Age
  - **Create Colony:**
    - Owner: Last Created Country
    - Species: Event Target:RisanSpecies
  - **Create Pop Group:**
    - Species: Event Target:RisanSpecies
  - **Create Pop Group:**
    - Species: Event Target:RisanSpecies
  - Build: **Regional Capitals**
  - Build: **Primitive Farms**
  - **The newly created country:**
    - **The capital planet:**
      - Rename to **"Risa"**
  - Transfer ownership to: Target "risian hedony"

## Flags set by this event

`risian_hedony`, `warpcapable_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
