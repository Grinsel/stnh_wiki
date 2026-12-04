# STH_performance.301

- **Type:** Event
- **ID:** `STH_performance.301`
- **Listed in:** [Events > STH_performance](https://www.stnewhorizons.org/ai/events/groups/sth-performance.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.301](https://www.stnewhorizons.org/events.html?namespace=STH_performance&selectedEvent=STH_performance.301)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_performance` (faction: generic, category: misc, 25 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_performance.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Global flag *"sth_perf_species_refresh_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"sth_perf_species_refresh_cooldown"* (90 days)
- **Every Galaxy Species:**
  - **If the following is true:**
    - Is Robotic Species: **yes**
  - **Then do:**
    - Set species flag *"robotic_species"*
  - **Otherwise:**
    - Remove Species Flag: Robotic Species
  - **If the following is true:**
    - Has trait **Assimilated** OR Has trait **Partially Assimilated**
  - **Then do:**
    - Set species flag *"assimilated_species"*
  - **Otherwise:**
    - Remove Species Flag: Assimilated Species
  - **If the following is true:**
    - Has trait **Feline**
  - **Then do:**
    - Set species flag *"feline_species"*
  - **Otherwise:**
    - Remove Species Flag: Feline Species
  - **If the following is true:**
    - Has trait **Holographic Lifeform**
  - **Then do:**
    - Set species flag *"holographic_species"*
  - **Otherwise:**
    - Remove Species Flag: Holographic Species
  - **If the following is true:**
    - Has trait **Non Corporeal**
  - **Then do:**
    - Set species flag *"non_corporeal"*
  - **Otherwise:**
    - Remove Species Flag: Non Corporeal
  - **If the following is true:**
    - Has trait **Cybernetic**
  - **Then do:**
    - Set species flag *"cybernetic_species"*
  - **Otherwise:**
    - Remove Species Flag: Cybernetic Species
  - **If the following is true:**
    - Has trait **Aquatic**
  - **Then do:**
    - Set species flag *"aquatic_species"*
  - **Otherwise:**
    - Remove Species Flag: Aquatic Species
  - **If the following is true:**
    - Sth Species Has Basic Telepathic Traits: **yes**
  - **Then do:**
    - Set species flag *"telepathic_species"*
  - **Otherwise:**
    - Remove Species Flag: Telepathic Species
  - **If the following is true:**
    - Has Virtual Species Trait: **yes**
  - **Then do:**
    - Set species flag *"sth_sp_virtual"*
  - **Otherwise:**
    - Remove Species Flag: Sth Sp Virtual
  - **If the following is true:**
    - Is Archetype: Biological OR Is Archetype: HUMANOID OR Is Archetype: AQUATIC OR Is Archetype: INSECTOID OR Is Archetype: VORTA
    - **None of these:**
      - Has trait **Assimilated**
      - Has trait **Partially Assimilated**
  - **Then do:**
    - Set species flag *"food_upkeep"*
  - **Otherwise:**
    - Remove Species Flag: Food Upkeep
  - **If the following is true:**
    - Is Archetype: CRYSTALLINE OR Is Archetype: LITHOID OR Is Archetype: SILICOID
  - **Then do:**
    - Set species flag *"mineral_upkeep"*
  - **Otherwise:**
    - Remove Species Flag: Mineral Upkeep
  - **If the following is true:**
    - Is Archetype: Machine OR Is Archetype: Mechanical OR Is Archetype: Hologram OR Is Archetype: Android
  - **Then do:**
    - Set species flag *"energy_upkeep"*
  - **Otherwise:**
    - Remove Species Flag: Energy Upkeep
  - **If the following is true:**
    - Is Archetype: Hologram
  - **Then do:**
    - Set species flag *"hologram_upkeep"*
    - **Otherwise:**
      - Remove Species Flag: Hologram Upkeep
  - **If the following is true:**
    - Is Archetype: CHANGELING
  - **Then do:**
    - Set species flag *"changeling_upkeep"*
    - **Otherwise:**
      - Remove Species Flag: Changeling Upkeep
  - **If the following is true:**
    - Is Archetype: FLUIDIC
  - **Then do:**
    - Set species flag *"fluidic_upkeep"*
    - **Otherwise:**
      - Remove Species Flag: Fluidic Upkeep
  - **If the following is true:**
    - Is Archetype: JEMHADAR
    - Has trait **Ketracel-White Addiction**
  - **Then do:**
    - Set species flag *"species_ketracel_upkeep"*
  - **Otherwise:**
    - Remove Species Flag: Species Ketracel Upkeep
  - **If the following is true:**
    - **None of these:**
      - Is Robotic Species: **yes**
      - Is Archetype: Machine
      - Is Archetype: Mechanical
      - Is Archetype: Android
      - Is Archetype: Hologram
  - **Then do:**
    - Set species flag *"species_can_vote"*
  - **Otherwise:**
    - Remove Species Flag: Species Can Vote

## Flags set by this event

`aquatic_species`, `assimilated_species`, `changeling_upkeep`, `cybernetic_species`, `energy_upkeep`, `feline_species`, `fluidic_upkeep`, `food_upkeep`, `hologram_upkeep`, `holographic_species`, `mineral_upkeep`, `non_corporeal`, `robotic_species`, `species_can_vote`, `species_ketracel_upkeep`, `sth_perf_species_refresh_cooldown`, `sth_sp_virtual`, `telepathic_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
