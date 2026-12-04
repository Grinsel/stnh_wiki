# Technological Development: Progress on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2020`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2020](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2020)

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

The \[pre_ftl_species.GetNamePlural\] of \[pre_ftl_planet.GetName\] have proven to be natural scientists. Our advisors stationed on their homeworld are impressed with the progress they have been making. Their reports indicate that our mission to advance the \[pre_ftl_species.GetName\] civilization to the Space Age may finish ahead of schedule.

## Trigger Conditions

The event can only fire if:

- **Any Observed Pre Ftl Within Border:**
  - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
  - **The species:**
    - Has trait **Natural Engineers** OR Has trait **Natural Physicists** OR Has trait **Natural Sociologists**
  - **Not:** Country flag *"scientists_development"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Observed Pre Ftl Within Border:**
  - **Where:**
    - Is Under Open Technological Enlightenment: Root OR Country flag *"espionage_operation_targeted_by"* is set OR @Root = true
    - **The species:**
      - Has trait **Natural Engineers** OR Has trait **Natural Physicists** OR Has trait **Natural Sociologists**
    - **Not:** Country flag *"scientists_development"* is set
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
