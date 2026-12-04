# Technological Development: Progress on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2014`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2014](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2014)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Technological Development: Progress on \[pre_ftl_planet.GetName\] (text key `observation.2014.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_friendly_enlightenment` ([image](https://www.stnewhorizons.org/pictures/friendly_enlightenment.webp))
- **Source file:** `observation_events.txt`

## Description

The people of \[pre_ftl_planet.GetName\] are delighted with the technology we have been sharing with them. They have flocked to the enclaves we established on the surface of their world, bombarding our scientists with questions about our culture and history.

The eagerness of the \[pre_ftl_planet.Owner.GetSpeciesNamePlural\] to learn more about us has accelerated our mission to advance the technological progress of their civilization. We have revised our initial time estimates.

## Trigger Conditions

The event can only fire if:

- **Any Observed Pre Ftl Within Border:**
  - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - **The species:**
    - Has trait **Quick Learners**
  - **Not:** Country flag *"quick_learners_development"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
    - **The species:**
      - Has trait **Quick Learners**
    - **Not:** Country flag *"quick_learners_development"* is set
  - Remember this as target *"pre_ftl_country"*
  - Set variable *"TechProgressPercentage"* = 20
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
  - Set country flag *"quick_learners_development"*
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - +384 Add Situation Progress

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *\[pre_ftl_country.GetName\]: +\[pre_ftl_country.TechProgressPercentage\]% Technological Progression.* (key `tech_progress_gain_tt`)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "pre ftl country":**
    - Clear Variable: TechProgressPercentage

## Flags set by this event

`quick_learners_development`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
