# STH_trill_mechanics.454

- **Type:** Event
- **ID:** `STH_trill_mechanics.454`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.454](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.454)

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
  - Leader flag *"nilanikahn"* is set OR Leader flag *"lalkahn"* is set OR Leader flag *"lenarakahn"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"kashatal"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:TrillSpecies
    - Name: Lal Kahn
    - Gender: Female
    - +28 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Joined Trill
      - Trait: Kahn Symbiont
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"lalkahn"*
      - Set leader flag *"kahn"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"lalkahn"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:TrillSpecies
    - Name: Lenara Kahn
    - Gender: Female
    - +18 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - **Traits:**
      - Trait: Joined Trill
      - Trait: Kahn Symbiont
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"lenarakahn"*
      - Set leader flag *"kahn"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"lenarakahn"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:TrillSpecies
    - Name: Damar Kahn
    - Gender: Male
    - +21 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Joined Trill
      - Trait: Tal Symbiont
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"damarkahn"*
      - Set leader flag *"kahn"*
      - Trill Hero Recruit Message: **yes**

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Flags set by this event

`damarkahn`, `kahn`, `lalkahn`, `lenarakahn`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
