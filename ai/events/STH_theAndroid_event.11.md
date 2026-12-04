# The Android

- **Type:** Event
- **ID:** `STH_theAndroid_event.11`
- **Listed in:** [Events > STH_theAndroid_event](https://www.stnewhorizons.org/ai/events/groups/sth-theandroid-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.11](https://www.stnewhorizons.org/events.html?namespace=STH_theAndroid_event&selectedEvent=STH_theAndroid_event.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_theAndroid_event` (faction: generic, category: anomaly, 11 events)
- **Title:** The Android (text key `STH_theAndroid_event.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root.Capital_Scope`
- **Picture:** `sth_GFX_evt_theAndroid4` ([image](https://www.stnewhorizons.org/pictures/theAndroid4.webp))
- **Source file:** `STH_anomaly_theAndroid.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

\[FromFrom.GetName\] has diligently studied the material made available to \[FromFrom.GetHerHim\], and after many years now holds the equivalent of a number of advanced degrees in a variety of fields.

With a keen aptitude for science, \[FromFrom.GetName\] has asked to be allowed to join the fleet and represent the \[Root.GetName\] in its efforts to explore the galaxy.

**Condition** (this text is used if):

- **Any one of:**
  - Country flag *"androidData"* is set
  - **The source's source:**
    - Leader flag *"androidData"* is set

## Description variant 2 of 3

\[FromFrom.GetName\] has diligently studied the material made available to \[FromFrom.GetHerHim\], and after many years now holds the equivalent of a number of advanced degrees in a variety of fields.

With a keen aptitude for governance and population management, \[FromFrom.GetName\] has asked to be allowed to be considered fully sentient, with the right to engage in politics.

While some are uneasy with \[FromFrom.GetName\]'s demeanour, so far nothing has indicated \[FromFrom.GetSheHe\] would be anything other than an asset.

**Condition** (this text is used if):

- **Any one of:**
  - Country flag *"androidLore"* is set
  - **The source's source:**
    - Leader flag *"androidLore"* is set

## Description variant 3 of 3

\[FromFrom.GetName\]'s development has been slow, with many suspecting that its neural nets were damaged in the attack on \[From.GetName\].

While \[FromFrom.GetHerHis\] cognitive facilities are weak, \[FromFrom.GetSheHe\] does have an aptitude for certain games exposed during \[FromFrom.GetHerHis\] tutoring. These games are close to a number of \[Root.GetName\] ground combat simulations, and many believe that \[FromFrom.GetName\] could function adequately as a ground defence coordinator.

**Condition** (this text is used if):

- **Any one of:**
  - Country flag *"androidB4"* is set
  - **The source's source:**
    - Leader flag *"androidB4"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Target "androidSpecies" exists
- **Then do:**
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

## Options (2)

1. Allow \[FromFrom.GetName\] to serve.
2. Refuse \[FromFrom.GetName\]'s request.

## Option 1 of 2: Allow \[FromFrom.GetName\] to serve.

Button text key: `STH_theAndroid_event.11.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **Any one of:**
      - Country flag *"androidData"* is set
      - **The source's source:**
        - Leader flag *"androidData"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Scientist
      - Species: Event Target:AndroidSpecies
      - Name: Data
      - +1 Skill
      - +30 Set Age
      - Randomize Traits: **no**
      - Custom Catch Phrase: I aspire, sir. To be better than I am.
      - Custom Description: Data was a Soong-type android, the first and only such being to ever enter Starfleet. Data was created in the 2330s on the planet Omicron Theta by Dr. Noonian Soong.
      - **Traits:**
        - Trait: Miracle Worker
        - Trait: Spark of Genius
        - Trait: Observant
    - **The newly created leader:**
      - Set Gender: Male
      - Set leader flag *"androidData"*
  - **If the following is true:**
    - **Any one of:**
      - Country flag *"androidLore"* is set
      - **The source's source:**
        - Leader flag *"androidLore"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: Official
      - Species: Event Target:AndroidSpecies
      - Name: Lore
      - +1 Skill
      - +30 Set Age
      - Randomize Traits: **no**
      - Custom Description: Lore was the first known 'working' Soong-type android, created in the 2330s on the planet Omicron Theta by Dr. Noonian Soong.
      - **Traits:**
        - Trait: Spark of Genius
        - Trait: Fortifier
    - **The newly created leader:**
      - Set Gender: Male
      - Set leader flag *"androidLore"*
  - **If the following is true:**
    - **Any one of:**
      - Country flag *"androidB4"* is set
      - **The source's source:**
        - Leader flag *"androidB4"* is set
  - **Then do:**
    - **Create a new leader:**
      - Class: General
      - Species: Event Target:AndroidSpecies
      - Name: B4
      - +1 Skill
      - +30 Set Age
      - Randomize Traits: **no**
      - Custom Description: B4 was the first prototype Soong-type android, created in the 2330s on the planet Omicron Theta by Dr. Noonian Soong.
      - **Traits:**
        - Trait: Arrested Development
        - Trait: Defender
    - **The newly created leader:**
      - Set Gender: Male
      - Set leader flag *"androidB4"*
  - **The newly created leader:**
    - Remember this as target *"androidLeader"*
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**

### Flags set

`androidB4`, `androidData`, `androidLore`

## Option 2 of 2: Refuse \[FromFrom.GetName\]'s request.

Button text key: `STH_theAndroid_event.11.b`

### Effects

- ***Behind the scenes:***

## Triggered By (2)

Events that fire this event:

- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.10.md) (`STH_theAndroid_event.10`) - via option 1 "Understood."
- [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.32.md) (`STH_theAndroid_event.32`) - via option 1 "Understood."

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_fix.3`](https://www.stnewhorizons.org/ai/events/STH_fix.3.md)
- depth 1: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1.md) (`STH_theAndroid_event.1`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.10.md) (`STH_theAndroid_event.10`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.20.md) (`STH_theAndroid_event.20`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.21.md) (`STH_theAndroid_event.21`)
- depth 2: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.30.md) (`STH_theAndroid_event.30`)
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.11.md) (`STH_theAndroid_event.11`) <- **this event**
- depth 3: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.31.md) (`STH_theAndroid_event.31`)
- depth 4: [The Android](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.32.md) (`STH_theAndroid_event.32`)
- depth 2: [`STH_fix.81`](https://www.stnewhorizons.org/ai/events/STH_fix.81.md)
- depth 2: [`STH_theAndroid_event.1001`](https://www.stnewhorizons.org/ai/events/STH_theAndroid_event.1001.md)

## Flags set by this event

`android_species`, `androidB4`, `androidData`, `androidLore`, `cybernetic_species`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
