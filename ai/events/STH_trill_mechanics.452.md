# STH_trill_mechanics.452

- **Type:** Event
- **ID:** `STH_trill_mechanics.452`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.452](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.452)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_trill_mechanics` (faction: generic, category: misc, 32 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_trill_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Leader flag *"orionegard"* is set OR Leader flag *"kiristagard"* is set OR Leader flag *"verjylgard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"orionegard"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TrillSpecies
    - Name: Kirista Gard
    - Gender: Female
    - +20 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"kiristagard"*
      - Set leader flag *"gard"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"kiristagard"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:TrillSpecies
    - Name: Verjyl Gard
    - Gender: Female
    - +18 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - **Traits:**
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"verjylgard"*
      - Set leader flag *"gard"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"verjylgard"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TrillSpecies
    - Name: Hiziki Gard
    - Gender: Male
    - +22 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"hizikigard"*
      - Set leader flag *"gard"*
      - Trill Hero Recruit Message: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Flags set by this event

`gard`, `hizikigard`, `kiristagard`, `verjylgard`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
