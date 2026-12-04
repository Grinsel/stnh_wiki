# Technological Development: Setback on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2018`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2018](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2018)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Technological Development: Setback on \[pre_ftl_planet.GetName\] (text key `observation.2018.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_alien_segregation` ([image](https://www.stnewhorizons.org/pictures/alien_segregation.webp))
- **Source file:** `observation_events.txt`

## Description

We are having difficulty finding scientific advisors willing to take part in our mission of technological development on \[pre_ftl_planet.GetName\]. Given the... unique appearance and odor of the \[pre_ftl_species.GetName\], being in their presence is a challenge, to say the least.

An assignment to the surface of \[pre_ftl_planet.GetName\] has come to be regarded as a punishment. This has unfortunately delayed the progress of our mission.

## Trigger Conditions

The event can only fire if:

- **Any Observed Pre Ftl Within Border:**
  - **None of these:**
    - Country flag *"repugnant_learners_development"* is set
    - **Is Broken Shackles Pre Ftl To Scope:**
      - SCOPE: Root
  - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - **The species:**
    - Has trait **Repugnant**
  - **Any Situation:**
    - Is Situation Type: Technological Progression
    - Situation Progress: more than 400

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - **None of these:**
      - Country flag *"repugnant_learners_development"* is set
      - **Is Broken Shackles Pre Ftl To Scope:**
        - SCOPE: Root
    - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
    - **The species:**
      - Has trait **Repugnant**
  - Remember this as target *"pre_ftl_country"*
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
  - Set country flag *"repugnant_learners_development"*
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - -384 Add Situation Progress

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

**Tooltip:** *\[pre_ftl_country.GetName\]: -20% Technological Progression.* (key `observation.2018.tt`)

## Flags set by this event

`repugnant_learners_development`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
