# STH_fix.68

- **Type:** Event
- **ID:** `STH_fix.68`
- **Listed in:** [Events > STH_fix](https://www.stnewhorizons.org/ai/events/groups/sth-fix.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.68](https://www.stnewhorizons.org/events.html?namespace=STH_fix&selectedEvent=STH_fix.68)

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
  - **Not:** Target "androidSpecies" exists
- **Then do:**
  - **Create a new species:**
    - Name: Android
    - Class: Android
    - Portrait: Data 01
    - **Traits:**
      - Trait: Android
      - Trait: Custom-Made
  - **Last Created Species:**
    - Remember this as target *"androidSpecies"*
    - Set species flag *"cybernetic_species"*
    - Set species flag *"android_species"*
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:AndroidSpecies
  - Name: Data
  - +3 Skill
  - +30 Set Age
  - Randomize Traits: **no**
  - Custom Catch Phrase: I aspire, sir. To be better than I am.
  - Custom Description: Data was a Soong-type android, the first and only such being to ever enter Starfleet. Data was created in the 2330s on the planet Omicron Theta by Dr. Noonian Soong.
  - **Traits:**
    - Trait: Miracle Worker
    - Trait: Spark of Genius
    - Trait: Observant
- **The newly created leader:**
  - Set Gender: Male
  - Set leader flag *"androidData"*
  - Change Leader Portrait: CharData

## Flags set by this event

`android_species`, `androidData`, `cybernetic_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
