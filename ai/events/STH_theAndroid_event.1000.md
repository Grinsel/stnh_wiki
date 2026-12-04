# Abandoned colony

- **Type:** Event
- **ID:** `STH_theAndroid_event.1000`
- **Listed in:** [Events > STH_theAndroid_event](https://www.stnewhorizons.org/ai/events/groups/sth-theandroid-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.1000](https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.1000)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theAndroid_event` (faction: generic, category: anomaly, 11 events)
- **Title:** Abandoned colony (text key `STH_theAndroid_event.1000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theAndroid2` ([image](https://www.stnewhorizons.org/pictures/theAndroid2.webp))
- **Source file:** `STH_anomaly_theAndroid.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

It appears that \[From.GetName\] at one point hosted a Human population before being eradicated. Time has worn the buildings, but one structure appears fully preserved.

On investigation the away team is surprised to discover a Humanoid machine - an android - partially disassembled on a raised table within the structure.

Scans reveal however that the machine is unrecoverable, having suffered significant damage over the years.

**Condition** (this text is used if):

- **The owner:**
  - Species class is **Humanoid**

## Description variant 2 of 3

It appears that \[From.GetName\] at one point hosted a Human population before being eradicated. Time has worn the buildings, but one structure appears fully preserved.

On investigation the away team is surprised to discover a Humanoid machine - an android - partially disassembled on a raised table within the structure.

Scans reveal however that the machine is unrecoverable, having suffered significant damage over the years.

**Condition** (this text is used if):

- **For any country where:**
  - Species class is **Humanoid**
  - Has communications with The root scope -> The owner

## Description variant 3 of 3

It appears that \[From.GetName\] at one point hosted a population of unknown aliens before being eradicated. Time has worn the buildings, but one structure appears fully preserved.

On investigation the away team is surprised to discover a bipedal machine - an android - partially disassembled on a raised table within the structure.

Scans reveal however that the machine is unrecoverable, having suffered significant damage over the years.

**Condition** (this text is used if):

- **None of these:**
  - **For any country where:**
    - Species class is **Humanoid**
    - Has communications with The root scope -> The owner
  - **The owner:**
    - Species class is **Humanoid**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Create a new species:**
    - Name: Android
    - Class: Android
    - Portrait: Data 01
    - **Traits:**
      - Trait: Android
      - Trait: Custom-Made
    - **Effect:**
      - Set species flag *"cybernetic_species"*
      - Set species flag *"android_species"*
  - **Last Created Species:**
    - Remember this as target *"androidSpecies"*
  - **Randomly choose one of:**
    - **70:**
      - **Create a new leader:**
        - Class: Scientist
        - Species: Event Target:AndroidSpecies
        - Name: Data
        - +1 Skill
        - +1 Set Age
        - **Traits:**
          - Trait: Spark of Genius
          - Trait: Observant
      - **The newly created leader:**
        - Set Gender: Male
        - Set leader flag *"androidData"*
        - Remember this as target *"androidLeader"*
        - Exile leader as: androidLeader
      - Set global flag *"data_disassembled"*
    - **10:**
      - **Create a new leader:**
        - Class: Official
        - Species: Event Target:AndroidSpecies
        - Name: Lore
        - +1 Skill
        - +1 Set Age
        - **Traits:**
          - Trait: Spark of Genius
          - Trait: Fortifier
      - **The newly created leader:**
        - Set Gender: Male
        - Set leader flag *"androidLore"*
        - Remember this as target *"androidLeader"*
        - Exile leader as: androidLeader
      - Set global flag *"lore_disassembled"*
    - **10:**
      - **Create a new leader:**
        - Class: General
        - Species: Event Target:AndroidSpecies
        - Name: B4
        - +1 Skill
        - +1 Set Age
        - **Traits:**
          - Trait: Arrested Development
          - Trait: Defender
      - **The newly created leader:**
        - Set Gender: Male
        - Set leader flag *"androidB4"*
        - Remember this as target *"androidLeader"*
        - Exile leader as: androidLeader
      - Set global flag *"b4_disassembled"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_theAndroid_event.1000.a`

### Effects

- ***Behind the scenes:***
- **The owner:**
  - **Very Small Scaling Research Reward:**
    - Research Type: Engineering Research
  - **Very Small Scaling Research Reward:**
    - Research Type: Physics Research
  - **Very Small Scaling Research Reward:**
    - Research Type: Society Research

## Flags set by this event

`android_species`, `androidB4`, `androidData`, `androidLore`, `b4_disassembled`, `cybernetic_species`, `data_disassembled`, `lore_disassembled`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
