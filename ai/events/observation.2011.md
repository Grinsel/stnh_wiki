# Technological Development: Setback on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2011`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2011](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Technological Development: Setback on \[pre_ftl_planet.GetName\] (text key `observation.2011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_friendly_enlightenment` ([image](https://www.stnewhorizons.org/pictures/friendly_enlightenment.webp))
- **Source file:** `observation_events.txt`

## Description

Our advisors on \[pre_ftl_planet.GetName\] are having trouble working with the local inhabitants in their mission to bring them up to a higher level of technology. Many \[pre_ftl_planet.Owner.GetSpeciesNamePlural\] refuse to have anything to do with us, and even those among them who are most eager to learn look upon our scientists with suspicion and disgust.

This xenophobia has unfortunately upset our timetables. Teaching the \[pre_ftl_planet.Owner.GetSpeciesNamePlural\] will take longer than expected.

## Trigger Conditions

The event can only fire if:

- **Any Observed Pre Ftl Within Border:**
  - Is Under Open Technological Enlightenment: Root
  - Is Xenophobe
  - **None of these:**
    - Country flag *"xenophobe_development"* is set
    - **Is Broken Shackles Pre Ftl To Scope:**
      - SCOPE: Root
  - **Any Situation:**
    - Is Situation Type: Technological Progression
    - Situation Progress: more than 400

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - Is Under Open Technological Enlightenment: Root
    - Is Xenophobe
    - **None of these:**
      - Country flag *"xenophobe_development"* is set
      - **Is Broken Shackles Pre Ftl To Scope:**
        - SCOPE: Root
  - Remember this as target *"pre_ftl_country"*
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
  - Set country flag *"xenophobe_development"*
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

`xenophobe_development`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
