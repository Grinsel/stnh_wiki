# Abduction Failed

- **Type:** Event
- **ID:** `observation.1003`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1003](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.1003)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Abduction Failed (text key `observation.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_country`
- **Picture:** `GFX_evt_colony_settlement` ([image](https://www.stnewhorizons.org/pictures/colony_settlement.webp))
- **Source file:** `observation_events.txt`

## Description

Unfortunately, our attempt to abduct the \[owner.GetPreFTLLower\] scientist from \[pre_ftl_country.GetName\] has failed. One of our ground shuttles intercepted \[abducted_scientist.GetHisHer\] motorcar, but as the paralyzed scientist was being moved into its hold with a levitation beam, a \[pre_ftl_country.GetSpeciesName\] atmospheric fighter arrived on the scene.

The shuttle safely escaped into orbit, but the levitation beam was interrupted and the scientist... well, it was a long fall. Hopefully \[abducted_scientist.GetHisHer\] death will be blamed on a rival \[pre_ftl_country.GetSpeciesName\] nation state.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROMFROMFROM:**
  - Remove Situation Flag: Has Ongoing Observation Event Chain
  - **The owner:**
    - Remember this as target *"pre_ftl_country"*
    - **The capital planet:**
      - Remember this as target *"pre_ftl_planet"*
  - **The capital planet -> Observation Outpost:**
    - Set Event Locked: **no**
- **The owner:**
  - Remember this as target *"observation_post_owner"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **Target "pre ftl country":**
  - +10 Add Awareness
- **The owner:**
  - **Observation Breach Effect:**
    - RESOLUTION: Non-Interference Act

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
