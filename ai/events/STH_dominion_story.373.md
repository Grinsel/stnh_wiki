# STH_dominion_story.373

- **Type:** Event
- **ID:** `STH_dominion_story.373`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.373](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.373)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Copy Techs From:**
  - **Target:** event_target:cardassian_union
- **Create a new leader:**
  - Class: Legendary Leader
  - Species: Event Target:CardassianSpecies
  - Name: Corat Damar
  - Gender: Male
  - +35 Set Age
  - +6 Skill
  - **Traits:**
    - Trait: Intellectual
    - Trait: Legendary Admiral
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"rebellion_damar"*
    - Set leader flag *"cardassian_rebellion_leader"*
    - Change Leader Portrait: CharDamar
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:CardassianSpecies
  - Name: Sigol Rusot
  - Gender: Male
  - +37 Set Age
  - +4 Skill
  - **Traits:**
    - Trait: Aggressive
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"rebellion_rusot"*
    - Set leader flag *"cardassian_rebellion_leader"*
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:CardassianSpecies
  - Name: Parn Goris
  - Gender: Male
  - +22 Set Age
  - +3 Skill
  - **Traits:**
    - Trait: Adaptable
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"rebellion_goris"*
    - Set leader flag *"cardassian_rebellion_leader"*
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:CardassianSpecies
  - Name: Tolan Seskal
  - Gender: Male
  - +27 Set Age
  - +2 Skill
  - **Traits:**
    - Trait: Trickster
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"rebellion_seskal"*
    - Set leader flag *"cardassian_rebellion_leader"*
- **Create a new leader:**
  - Class: Official
  - Species: Event Target:CardassianSpecies
  - Name: Mila
  - Gender: Female
  - +67 Set Age
  - +4 Skill
  - **Traits:**
    - Trait: Architectural Interest
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"rebellion_mila"*
    - Set leader flag *"cardassian_rebellion_leader"*
- **Create a new leader:**
  - Class: Scientist
  - Species: Event Target:CardassianSpecies
  - Name: Salet Vornar
  - Gender: Female
  - +21 Set Age
  - +3 Skill
  - **Traits:**
    - Trait: Careful
  - **Effect:**
    - Recruitable: **no**
    - Recruitable: **yes**
    - Set leader flag *"rebellion_vornar"*
    - Set leader flag *"cardassian_rebellion_leader"*

## Triggered By (1)

Events that fire this event:

- [For Cardassia!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) (`STH_dominion_story.370`) - via option 1 "For Cardassia!", option 2 "Become the Rebellion."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 16.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- depth 11: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`)
- depth 12: [Alpha Quadrant Expansion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.360.md) (`STH_dominion_story.360`)
- depth 13: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.361.md) (`STH_dominion_story.361`)
- depth 14: [The Dogs of War](https://www.stnewhorizons.org/ai/events/STH_dominion_story.365.md) (`STH_dominion_story.365`)
- depth 15: [For Cardassia!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.370.md) (`STH_dominion_story.370`)
- depth 16: [`STH_dominion_story.373`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.373.md) <- **this event**

## Flags set by this event

`cardassian_rebellion_leader`, `rebellion_damar`, `rebellion_goris`, `rebellion_mila`, `rebellion_rusot`, `rebellion_seskal`, `rebellion_vornar`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
