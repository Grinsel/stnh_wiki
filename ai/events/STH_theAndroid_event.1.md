# The Android

- **Type:** Event
- **ID:** `STH_theAndroid_event.1`
- **Listed in:** [Events > STH_theAndroid_event](https://www.stnewhorizons.org/ai/events/groups/sth-theandroid-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.1)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theAndroid_event` (faction: generic, category: anomaly, 11 events)
- **Title:** The Android (text key `STH_theAndroid_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_theAndroid2` ([image](https://www.stnewhorizons.org/pictures/theAndroid2.webp))
- **Source file:** `STH_anomaly_theAndroid.txt`

## Description (5 variants)

The event text has 5 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 5

It appears that \[From.GetName\] at one point hosted a Human population before being eradicated. Time has worn the buildings, but one structure appears fully preserved.

On investigation the away team is surprised to discover a Humanoid machine - an android - partially disassembled on a raised table within the structure.

Scans reveal that it may be possible to re-assemble the android.

**Condition** (this text is used if):

- **The owner:**
  - Species class is **Humanoid**
- **Not:** Global flag *"android_planet_backup"* is set

## Description variant 2 of 5

As the away team beams down and surveys the damage done to the colony, it is clear that the devastation is extensive, with most of the infrastructure and colonists destroyed or killed, the Crystalline Entity has caused a massive impact. However, one structure appears fully preserved.

On investigation the away team is surprised to discover a Humanoid machine - an android - partially disassembled on a raised table within the structure.

Scans reveal that it may be possible to re-assemble the android.

**Condition** (this text is used if):

- **The owner:**
  - Global flag *"the_android_trigger_01"* is set

## Description variant 3 of 5

It appears that \[From.GetName\] at one point hosted a Human population before being eradicated. Time has worn the buildings, but one structure appears fully preserved.

On investigation the away team is surprised to discover a Humanoid machine - an android - partially disassembled on a raised table within the structure.

Scans reveal that it may be possible to re-assemble the android.

**Condition** (this text is used if):

- **For any country where:**
  - Species class is **Humanoid**
  - Has communications with The root scope -> The owner
- **Not:** Global flag *"android_planet_backup"* is set

## Description variant 4 of 5

It appears that \[From.GetName\] at one point hosted a population of unknown aliens before being eradicated. Time has worn the buildings, but one structure appears fully preserved.

On investigation the away team is surprised to discover a bipedal machine - an android - partially disassembled on a raised table within the structure.

Scans reveal that it may be possible to re-assemble the android.

**Condition** (this text is used if):

- **None of these:**
  - **For any country where:**
    - Species class is **Humanoid**
    - Has communications with The root scope -> The owner
  - **The owner:**
    - Species class is **Humanoid**

## Description variant 5 of 5

It appears that there is a crashed ship on the surface of \[From.GetName\] on closer inspection it appears to have fled from another planet and crash landed some time ago. Inside the ship the team uncover a hidden lab.

On investigation the away team is surprised to discover a Humanoid machine - an android - partially disassembled on a raised table within the structure.

Scans reveal that it may be possible to re-assemble the android.

**Condition** (this text is used if):

- Global flag *"android_planet_backup"* is set

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - **The owner:**
    - Country flag *"STH_theAndroid_started"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"STH_theAndroid_started"*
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
  - Set country flag *"STH_theAndroid_started"*
  - **Last Created Species:**
    - Remember this as target *"androidSpecies"*
  - **Randomly choose one of:**
    - **70:**
      - **Modifier:**
        - `factor = 10000`
        - Country flag *"nooniensoong_preference_data"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"nooniensoong_preference_lore"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"nooniensoong_preference_b4"* is set
      - Set country flag *"androidData"*
      - **Create a new leader:**
        - Class: Scientist
        - Species: Event Target:AndroidSpecies
        - Name: Data
        - +2 Skill
        - +1 Set Age
        - Custom Catch Phrase: I aspire, sir. To be better than I am.
        - Custom Description: Data was a Soong-type android, the first and only such being to ever enter Starfleet. Data was created in the 2330s on the planet Omicron Theta by Dr. Noonian Soong.
        - **Traits:**
          - Trait: Miracle Worker
          - Trait: Spark of Genius
          - Trait: Observant
        - **Effect:**
          - Change Leader Portrait: CharData
          - **If the following is true:**
            - Is Tng Era: **no**
          - **Then do:**
            - **Change Leader Birthday:**
              - BIRTHDAY: 2338
          - **If the following is true:**
            - Is Tng Era: **yes**
          - **Then do:**
            - **Change Leader Birthday2:**
              - BIRTHDAY: 2338
      - **The newly created leader:**
        - Set Gender: Male
        - Set leader flag *"androidData"*
        - Set leader flag *"stengineer"*
        - Remember this as target *"androidLeader"*
        - Exile leader as: androidData
    - **10:**
      - **Modifier:**
        - `factor = 0`
        - Country flag *"nooniensoong_preference_data"* is set
      - **Modifier:**
        - `factor = 10000`
        - Country flag *"nooniensoong_preference_lore"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"nooniensoong_preference_b4"* is set
      - Set country flag *"androidLore"*
      - **Create a new leader:**
        - Class: Official
        - Species: Event Target:AndroidSpecies
        - Name: Lore
        - +2 Skill
        - +1 Set Age
        - Custom Description: Lore was the first known 'working' Soong-type android, created in the 2330s on the planet Omicron Theta by Dr. Noonian Soong.
        - **Traits:**
          - Trait: Spark of Genius
          - Trait: Fortifier
        - **Effect:**
          - **If the following is true:**
            - Is Tng Era: **no**
          - **Then do:**
            - **Change Leader Birthday:**
              - BIRTHDAY: 2337
          - **If the following is true:**
            - Is Tng Era: **yes**
          - **Then do:**
            - **Change Leader Birthday2:**
              - BIRTHDAY: 2337
      - **The newly created leader:**
        - Set Gender: Male
        - Set leader flag *"androidLore"*
        - Remember this as target *"androidLeader"*
        - Exile leader as: androidLore
    - **10:**
      - Set country flag *"androidB4"*
      - **Modifier:**
        - `factor = 0`
        - Country flag *"nooniensoong_preference_data"* is set
      - **Modifier:**
        - `factor = 0`
        - Country flag *"nooniensoong_preference_lore"* is set
      - **Modifier:**
        - `factor = 10000`
        - Country flag *"nooniensoong_preference_b4"* is set
      - **Create a new leader:**
        - Class: Commander
        - Species: Event Target:AndroidSpecies
        - Name: B4
        - +1 Skill
        - +1 Set Age
        - Custom Description: B4 was the first prototype Soong-type android, created in the 2330s on the planet Omicron Theta by Dr. Noonian Soong.
        - **Traits:**
          - Trait: Arrested Development
          - Trait: Defender
        - **Effect:**
          - **If the following is true:**
            - Is Tng Era: **no**
          - **Then do:**
            - **Change Leader Birthday:**
              - BIRTHDAY: 2335
          - **If the following is true:**
            - Is Tng Era: **yes**
          - **Then do:**
            - **Change Leader Birthday2:**
              - BIRTHDAY: 2335
      - **The newly created leader:**
        - Set Gender: Male
        - Set leader flag *"androidB4"*
        - Remember this as target *"androidLeader"*
        - Exile leader as: androidB4

## Options (3)

1. Activate the Android.
2. Disassemble the Android.
3. Passively study the Android.

## Option 1 of 3: Activate the Android.

Button text key: `STH_theAndroid_event.1.a`

### Effects

- **The owner:**
  - Set country flag *"STH_theAndroid_started"*
- ***Behind the scenes:***
  - Trigger event [STH_theAndroid_event.10](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.10.md) after 2 days

### Triggers events

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.10.md) (`STH_theAndroid_event.10`)

### Flags set

`STH_theAndroid_started`

## Option 2 of 3: Disassemble the Android.

Button text key: `STH_theAndroid_event.1.b`

### Effects

- **The owner:**
  - Set country flag *"STH_theAndroid_started"*
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **90:**
      - Trigger event [STH_theAndroid_event.20](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.20.md) after 2 days
    - **10:**
      - Trigger event [STH_theAndroid_event.21](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.21.md) after 2 days

### Triggers events

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.20.md) (`STH_theAndroid_event.20`)
- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.21.md) (`STH_theAndroid_event.21`)

### Flags set

`STH_theAndroid_started`

## Option 3 of 3: Passively study the Android.

Button text key: `STH_theAndroid_event.1.c`

### Effects

- **The owner:**
  - Set country flag *"STH_theAndroid_started"*
- ***Behind the scenes:***
  - Trigger event [STH_theAndroid_event.30](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.30.md) after 2 days

### Triggers events

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.30.md) (`STH_theAndroid_event.30`)

### Flags set

`STH_theAndroid_started`

## Triggered By (3)

Events that fire this event:

- [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md) - via its own effects (not a specific option)
- [`STH_fix.81`](https://www.stnewhorizons.org/ai/events/STH_fix.81.md) - via its own effects (not a specific option)
- [`STH_theAndroid_event.1001`](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1001.md) - via its own effects (not a specific option)

## Triggers (4)

Events this event fires:

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.10.md) (`STH_theAndroid_event.10`) - from option 1
- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.20.md) (`STH_theAndroid_event.20`) - from option 2
- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.21.md) (`STH_theAndroid_event.21`) - from option 2
- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.30.md) (`STH_theAndroid_event.30`) - from option 3

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md)
- depth 1: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1.md) (`STH_theAndroid_event.1`) <- **this event**
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.10.md) (`STH_theAndroid_event.10`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.20.md) (`STH_theAndroid_event.20`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.21.md) (`STH_theAndroid_event.21`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.30.md) (`STH_theAndroid_event.30`)
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.11.md) (`STH_theAndroid_event.11`)
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`)
- depth 4: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.32.md) (`STH_theAndroid_event.32`)
- depth 2: [`STH_fix.81`](https://www.stnewhorizons.org/ai/events/STH_fix.81.md)
- depth 2: [`STH_theAndroid_event.1001`](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1001.md)

## Flags set by this event

`android_species`, `androidB4`, `androidData`, `androidLore`, `cybernetic_species`, `stengineer`, `STH_theAndroid_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
