# STH_fix.120

- **Type:** Event
- **ID:** `STH_fix.120`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.120](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.120)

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
    - Has Carrier Flag: Baku Homeworld
  - Change Pc: Class M-O (Temperate)
  - **Every Owned Pop Group:**
    - **Where:**
      - **Not:** Species class is **Humanoid**
    - Kill Single Pop: **yes**
  - **Create a new country:**
    - Name: Ba'ku
    - **Civics:**
      - Civic: Environmentalist
      - Civic: Agrarian Idyll
    - Origin: Habitual Origins
    - Authority: Democratic
    - Species: Event Target:BakuSpecies
    - **Ethos:**
      - Ethic: Pacifist
      - Ethic: Fanatic Egalitarian
    - **Effect:**
      - Set country flag *"baku_community"*
      - Remember this globally as target *"baku_community"*
      - Set Graphical Culture: Industrial 01
      - Set country flag *"prewarp_age"*
      - Set Pre Ftl Age: Prewarp Age
      - Add Tech Progress Situation: **yes**
    - Type: Warp Capable
  - **Create Pop Group:**
    - Species: Event Target:BakuSpecies
  - **Create Pop Group:**
    - Species: Event Target:BakuSpecies
  - **Create Pop Group:**
    - Species: Event Target:BakuSpecies
  - **Create Pop Group:**
    - Species: Event Target:BakuSpecies
  - Transfer ownership to: Target "baku community"
  - Build: **Regional Capitals**
  - Build: **Primitive Farms**
  - Build: **Primitive Farms**

## Flags set by this event

`baku_community`, `prewarp_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
