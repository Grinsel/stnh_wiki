# Technological Development: Progress on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2022`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2022](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2022)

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

Our mission to bring technological development to the \[pre_ftl_species.GetNamePlural\] on \[pre_ftl_planet.GetName\] is proceeding ahead of schedule, in large part due to their unusual intelligence. Although theirs is a relatively young civilization, our scientific advisors see great potential in the \[pre_ftl_species.GetName\].

## Trigger Conditions

The event can only fire if:

- **Any Observed Pre Ftl Within Border:**
  - **None of these:**
    - Country flag *"intelligent_learners_development"* is set
    - **Is Broken Shackles Pre Ftl To Scope:**
      - SCOPE: Root
  - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - **The species:**
    - Has trait **Intelligent**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - **None of these:**
      - Country flag *"intelligent_learners_development"* is set
      - **Is Broken Shackles Pre Ftl To Scope:**
        - SCOPE: Root
    - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
    - **The species:**
      - Has trait **Intelligent**
  - Remember this as target *"pre_ftl_country"*
  - **The species:**
    - Remember this as target *"pre_ftl_species"*
  - **The capital planet:**
    - Remember this as target *"pre_ftl_planet"*
  - Set country flag *"scientists_development"*
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - +384 Add Situation Progress

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

**Tooltip:** *\[pre_ftl_country.GetName\]: +20% Technological Progression.* (key `observation.2014.tt`)

## Flags set by this event

`scientists_development`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
