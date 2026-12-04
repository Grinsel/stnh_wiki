# Operatives Captured on \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.203`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.203](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.203)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Operatives Captured on \[pre_ftl_planet.GetName\] (text key `observation.203.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_society_research` ([image](https://www.stnewhorizons.org/pictures/society_research.webp))
- **Source file:** `observation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

\[GetPreFTLUpper\] forces on \[pre_ftl_planet.GetName\] arrived at the crash site before we could get to our downed research team, and all survivors have been captured.

The \[GetPreFTLLowerPlural\] have established a perimeter around the shuttle wreckage, and their best scientists are no doubt in the process of analyzing it.

They now have indisputable evidence that life exists beyond their own world. Exactly what effect this will have on their society remains to be seen...

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 2 of 4

\[GetPreFTLUpper\] forces on \[pre_ftl_planet.GetName\] arrived at the crash site before we could get to our downed research team, and all survivors have been captured.

The \[GetPreFTLLowerPlural\] have established a perimeter around the shuttle wreckage, and they are no doubt in the process of analyzing it.

They now have indisputable evidence that life exists beyond their own world. Exactly what effect this will have on their society remains to be seen...

**Condition** (this text is used if):

- Is a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Description variant 3 of 4

\[GetPreFTLUpper\] forces on \[pre_ftl_planet.GetName\] arrived at the crash site before we could get to our downed research team, and all autonomous operatives have been captured.

The \[GetPreFTLLowerPlural\] have established a perimeter around the shuttle wreckage, and their best scientists are no doubt in the process of analyzing it.

They now have indisputable evidence that life exists beyond their own world. Exactly what effect this will have on their society remains to be seen...

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Regular Pre Ftl: **yes**

## Description variant 4 of 4

\[GetPreFTLUpper\] forces on \[pre_ftl_planet.GetName\] arrived at the crash site before we could get to our downed research team, and all autonomous operatives have been captured.

The \[GetPreFTLLowerPlural\] have established a perimeter around the shuttle wreckage, and they are no doubt in the process of analyzing it.

They now have indisputable evidence that life exists beyond their own world. Exactly what effect this will have on their society remains to be seen...

**Condition** (this text is used if):

- Is not a regular empire
- **Target "pre ftl country":**
  - Is Hive Mind Pre Ftl: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Remember this as target *"pre_ftl_planet"*
  - **The owner:**
    - Remember this as target *"pre_ftl_country"*

## Options (1)

1. This is not good.

## Option 1 of 1: This is not good.

Button text key: `observation.203.a`

### Effects

- **Target "pre ftl country":**
  - +100 Set Awareness
- ***Behind the scenes:***
  - Set country flag *"scientists_captured_chain"*
  - **Target "pre ftl planet":**
    - **Randomly choose one of:**
      - **33:**
        - **Carrier Event:**
          - Id: Observation.204
          - `days = 900`
          - +1800
        - **Modifier:**
          - `factor = 0`
          - **The owner:**
            - **None of these:**
              - Has Pre Ftl Age: Atomic Age
              - Has Pre Ftl Age: Early Space Age
      - **33:**
        - **Carrier Event:**
          - Id: Observation.208
          - `days = 900`
          - +1800
      - **33:**
        - **Carrier Event:**
          - Id: Observation.210
          - `days = 900`
          - +1800
        - **Modifier:**
          - `factor = 0`
          - **The owner:**
            - Is Xenophile

### Flags set

`scientists_captured_chain`

## Flags set by this event

`scientists_captured_chain`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
