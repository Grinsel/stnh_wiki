# STH_trill_mechanics.450

- **Type:** Event
- **ID:** `STH_trill_mechanics.450`
- **Listed in:** [Events > STH_trill_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-trill-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.450](https://www.stnewhorizons.org/events.html?namespace=STH_trill_mechanics&selectedEvent=STH_trill_mechanics.450)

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
  - **Any one of:**
    - Leader flag *"darzenodan"* is set
    - Leader flag *"norvoodan"* is set
    - Leader flag *"kaleelodan"* is set
    - Leader flag *"orthodan"* is set
    - Leader flag *"luzodan"* is set
    - Leader flag *"kareelodan"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"darzenodan"* is set
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"norvoodan"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:TrillSpecies
    - Name: Norvo Odan
    - Gender: Male
    - +25 Set Age
    - +2 Skill
    - Randomize Traits: **yes**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Engineer
      - Trait: Odan Symbiont
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"norvoodan"*
      - Set leader flag *"stengineer"*
      - Set leader flag *"odan"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"norvoodan"* is set
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"kaleelodan"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:TrillSpecies
    - Name: Kaleel Odan
    - Gender: Female
    - +32 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Odan Symbiont
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"kaleelodan"*
      - Set leader flag *"odan"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"kaleelodan"* is set
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"orthodan"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:TrillSpecies
    - Name: Orth Odan
    - Gender: Female
    - +26 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Odan Symbiont
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"orthodan"*
      - Set leader flag *"odan"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"orthodan"* is set
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"luzodan"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:TrillSpecies
    - Name: Luz Odan
    - Gender: Male
    - +24 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Diplomat
      - Trait: Joined Trill
      - Trait: Odan Symbiont
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"luzodan"*
      - Set leader flag *"ambassador"*
      - Set leader flag *"odan"*
      - Trill Hero Recruit Message: **yes**
      - Change Leader Portrait: CharOdan
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"luzodan"* is set
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"kareelodan"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Scientist
    - Species: Event Target:TrillSpecies
    - Name: Kareel Odan
    - Gender: Female
    - +28 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - **Traits:**
      - Trait: Ambassador
      - Trait: Odan Symbiont
      - Trait: Joined Trill
    - **Effect:**
      - Recruitable: **yes**
      - Set leader flag *"kareelodan"*
      - Set leader flag *"odan"*
      - Trill Hero Recruit Message: **yes**
- **If the following is true:**
  - **Any Owned Pop Group:**
    - Species class is **Humanoid**
  - Target "trillSpecies" exists
  - **The source:**
    - Leader flag *"kareelodan"* is set
  - **None of the following:**
    - **For any owned leader where:**
      - Leader flag *"kinjeerodan"* is set
- **Then do:**
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:TrillSpecies
    - Name: Kinjeer Odan
    - Gender: Male
    - +19 Set Age
    - +2 Skill
    - Randomize Traits: **no**
    - Background Planet: Event Target:TrillPlanet
    - **Traits:**
      - Trait: Odan Symbiont
      - Trait: Joined Trill
    - **Effect:**
      - Change Leader Portrait: CharCurzonDax
      - Recruitable: **yes**
      - Set leader flag *"kinjeerodan"*
      - Set leader flag *"odan"*
      - Trill Hero Recruit Message: **yes**
      - Change Background Job: Senior Ambassador
      - **Change Leader Birthday:**
        - BIRTHDAY: 2267

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Flags set by this event

`ambassador`, `kaleelodan`, `kareelodan`, `kinjeerodan`, `luzodan`, `norvoodan`, `odan`, `orthodan`, `stengineer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
