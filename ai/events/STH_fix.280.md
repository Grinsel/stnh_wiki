# STH_fix.280

- **Type:** Event
- **ID:** `STH_fix.280`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.280](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.280)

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

- *Log: "STH AI EXPANSION DEBUG: starting galaxy diagnostic pass"*
- **For every country:**
  - **Where:**
    - Is AI-controlled
    - **None of these:**
      - Country type is **Primitive**
      - Country type is **Static Primitive**
      - Country type is **Global Event**
      - Country type is **Enclave**
      - Country type is **Agency**
      - Country type is **Naval Museum**
      - Country type is **Science Ship**
      - Country type is **Shipyard**
    - **Any one of:**
      - Is Major Country: **yes**
      - Is Significant Country: **yes**
      - Is Medium Country: **yes**
      - Country flag *"klingon_empire"* is set
      - Country flag *"romulan_star_empire"* is set
      - Country flag *"cardassian_union"* is set
      - Country flag *"the_dominion"* is set
      - Country flag *"ferengi_alliance"* is set
      - Country flag *"breen_confederacy"* is set
      - Country flag *"gorn_empire"* is set
      - Country flag *"tholian_assembly"* is set
      - Country flag *"orion_free_states"* is set
  - Sth Ai Expansion Debug Log Effect: **yes**
  - Sth Ai Expansion Frontier Debug Log Effect: **yes**
- *Log: "STH AI EXPANSION DEBUG: finished galaxy diagnostic pass"*

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
