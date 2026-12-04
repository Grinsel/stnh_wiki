# New Weapons on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.209`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.209](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.209)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** New Weapons on \[pre_ftl_planet.GetName\] (text key `observation.209.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_ground_combat` ([image](https://www.stnewhorizons.org/pictures/ground_combat.webp))
- **Source file:** `observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

The nation state on \[pre_ftl_planet.GetName\] that shot down our shuttle has forced our captured scientists to design new instruments of war for their military. With this equipment, they have successfully invaded several neighboring states and are now in the process of uniting the entire \[pre_ftl_planet.GetPlanetHabitat\] under their rule.

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 2 of 4

The consciousness on \[pre_ftl_planet.GetName\] that shot down our shuttle has forced our captured scientists to design new instruments of war for their military. With this equipment, they have successfully invaded several neighboring hives and are now in the process of uniting the entire \[pre_ftl_planet.GetPlanetHabitat\] under their rule.

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Description variant 3 of 4

The nation state on \[pre_ftl_planet.GetName\] that shot down our shuttle has forced our captured drones to design new instruments of war for their military. With this equipment, they have successfully invaded several neighboring states and are now in the process of uniting the entire \[pre_ftl_planet.GetPlanetHabitat\] under their rule.

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 4 of 4

The consciousness on \[pre_ftl_planet.GetName\] that shot down our shuttle has forced our captured \[root.GetIndividualName\] to design new instruments of war for their military. With this equipment, they have successfully invaded several neighboring hives and are now in the process of uniting the entire \[pre_ftl_planet.GetPlanetHabitat\] under their rule.

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Options (1)

1. This is intolerable!

## Option 1 of 1: This is intolerable!

Button text key: `observation.209.a`

**Tooltip:** *\[pre_ftl_country.GetName\]: +50% Technological Progression Rate.* (key `acquired_tech_tooltip`)

### Effects

- **Target "pre ftl country":**
  - Set country flag *"acquired_tech"*
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain
- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **no**

### Flags set

`acquired_tech`

## Flags set by this event

`acquired_tech`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
