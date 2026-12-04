# STH_augment.1

- **Type:** Event
- **ID:** `STH_augment.1`
- **Listed in:** [Events > STH_augment](https://www.stnewhorizons.org/ai/events/groups/sth-augment.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_augment&selectedEvent=STH_augment.1](https://www.stnewhorizons.org/events.html?namespace=STH_augment&selectedEvent=STH_augment.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_augment` (faction: generic, category: misc, 1 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_augment_mechanics.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"augment_khanate"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - **Starbase:**
    - **Set Starbase Building:**
      - +1 Slot
      - Building: Crew Quarters
- **Create a new fleet:**
  - **Effect:**
    - Transfer ownership to: The root scope
    - Set Location: Root.Capital Scope.Star
    - **Repeat while:**
      - `count = 6`
      - Create Generic Corvette: **yes**
- **Create a new leader:**
  - Class: Official
  - Name: Malik
  - Species: Event Target:HumanAugmentSpecies
  - +20 Set Age
  - +3 Skill
  - Gender: Male
  - **Traits:**
    - Trait: Iron Fist
    - Trait: Genetically Augmented
- **Create a new leader:**
  - Class: Commander
  - Name: Saul
  - Species: Event Target:HumanAugmentSpecies
  - +20 Set Age
  - +3 Skill
  - Gender: Male
  - **Traits:**
    - Trait: Aggressive
    - Trait: Genetically Augmented
- **Create a new leader:**
  - Class: Scientist
  - Name: Lokesh
  - Species: Event Target:HumanAugmentSpecies
  - +20 Set Age
  - +2 Skill
  - Gender: Male
  - **Traits:**
    - Trait: Genius: Biology
    - Trait: Genetically Augmented
- **Create a new leader:**
  - Class: Scientist
  - Name: Jaya
  - Species: Event Target:HumanAugmentSpecies
  - +20 Set Age
  - +2 Skill
  - Gender: Female
  - **Traits:**
    - Trait: Genius: Industry
    - Trait: Genetically Augmented
- **Create a new leader:**
  - Class: Scientist
  - Name: Yavar
  - Species: Event Target:HumanAugmentSpecies
  - +20 Set Age
  - +2 Skill
  - Gender: Male
  - **Traits:**
    - Trait: Genius: Particles
    - Trait: Genetically Augmented

## Triggered By (1)

Events that fire this event:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.14.md) (`STH_federation_story.14`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unusual Activity](https://www.stnewhorizons.org/ai/events/STH_federation_story.1.md) (`STH_federation_story.1`)
- depth 1: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.2.md) (`STH_federation_story.2`)
- depth 2: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.3.md) (`STH_federation_story.3`)
- depth 3: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.8.md) (`STH_federation_story.8`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.9.md) (`STH_federation_story.9`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_federation_story.14.md) (`STH_federation_story.14`)
- depth 6: [`STH_augment.1`](https://www.stnewhorizons.org/ai/events/STH_augment.1.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
