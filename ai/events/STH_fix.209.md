# STH_fix.209

- **Type:** Event
- **ID:** `STH_fix.209`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.209](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.209)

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

- **For every country:**
  - **Where:**
    - Country type is **Great House**
    - **Not:** Country flag *"klingon_empire"* is set
  - **If the following is true:**
    - Target "klingon empire" exists
  - **Then do:**
    - **For every owned leader:**
      - Transfer ownership to: Target "klingon empire"
    - **For every owned planet:**
      - Transfer ownership to: Target "klingon empire"
    - **For every owned fleet:**
      - Transfer ownership to: Target "klingon empire"
  - Destroy country: yes
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Set country flag *"federation_integration_kdf_great_houses_integrate"*
  - Set country flag *"federation_integration_kdf_great_houses_pirate"*

## Flags set by this event

`federation_integration_kdf_great_houses_integrate`, `federation_integration_kdf_great_houses_pirate`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
