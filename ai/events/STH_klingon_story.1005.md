# Incoming Transmission - Doctor Antaak

- **Type:** Event
- **ID:** `STH_klingon_story.1005`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1005](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.1005)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Incoming Transmission - Doctor Antaak (text key `STH_klingon_story.1005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description

The trials have succeeded - we now understand how to integrate Human Augment DNA into a test subject.

All that is left to do is choose which traits we wish to integrate. Unfortunately certain incompatibilities prevent us from applying both.

Once chosen there is nothing to prevent us from applying these changes to the entire Klingon population!

The only minor side-effect is the potential loss of certain Klingon cosmetic features...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "antaak" exists
- **Otherwise:**
  - **Create a new species:**
    - Name: Klingon
    - Class: TREKHEROES
    - Portrait: Antaak
    - **Traits:**
      - Trait: Strong
      - Trait: Resilient
  - Ensure Male Antaak: **yes**

## Options (4)

1. Apply superior intelligence DNA.
2. Apply superior reflexes and strength DNA.
3. Cosmetic features?!
4. The risk is too great. Halt the trials.

## Option 1 of 4: Apply superior intelligence DNA.

Button text key: `STH_klingon_story.1005.a`

### Effects

- **Response text:** Understood. Qapla'.
- ***Behind the scenes:***
  - Set global flag *"augmentVirus"*
  - Klingon Augments Active: **yes**
  - Trigger event [STH_klingon_story.1007](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) after 360 days (random delay up to 30 days)
  - **For every country:**
    - **Where:**
      - Species class is **Humanoid**
    - **Modify Species:**
      - Species: Event Target:KlingonSpecies
      - Base: Event Target:KlingonSpecies
      - Gain trait: **Intelligent**
      - Change Scoped Species: **yes**
  - **For every country:**
    - **Where:**
      - **Any Owned Pop Species:**
        - Species class is **Humanoid**
    - **Every Owned Pop Group:**
      - **Where:**
        - Species class is **Humanoid**
      - **Modify Species:**
        - Species: Event Target:KlingonSpecies
        - Base: Event Target:KlingonSpecies
        - Gain trait: **Intelligent**
        - Change Scoped Species: **yes**

### Triggers events

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`)

### Flags set

`augmentVirus`

## Option 2 of 4: Apply superior reflexes and strength DNA.

Button text key: `STH_klingon_story.1005.b`

### Effects

- **Response text:** Understood. Qapla'.
- ***Behind the scenes:***
  - Set global flag *"augmentVirus"*
  - Klingon Augments Active: **yes**
  - Trigger event [STH_klingon_story.1007](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) after 360 days (random delay up to 30 days)
  - **For every country:**
    - **Where:**
      - Species class is **Humanoid**
    - **Modify Species:**
      - Species: Event Target:KlingonSpecies
      - Base: Event Target:KlingonSpecies
      - Lose trait: **Strong**
      - Gain trait: **Very Strong**
      - Change Scoped Species: **yes**
    - **Modify Species:**
      - Species: This
      - Base: Event Target:KlingonSpecies
      - Gain trait: **Quick Learners**
      - Change Scoped Species: **yes**
  - **For every country:**
    - **Where:**
      - **Any Owned Pop Species:**
        - Species class is **Humanoid**
    - **Every Owned Pop Group:**
      - **Where:**
        - Species class is **Humanoid**
      - **Modify Species:**
        - Species: Event Target:KlingonSpecies
        - Base: Event Target:KlingonSpecies
        - Lose trait: **Brak'lul**
        - Gain trait: **Very Strong**
        - Change Scoped Species: **yes**
      - **Modify Species:**
        - Species: This
        - Base: Event Target:KlingonSpecies
        - Gain trait: **Quick Learners**
        - Change Scoped Species: **yes**

### Triggers events

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`)

### Flags set

`augmentVirus`

## Option 3 of 4: Cosmetic features?!

Button text key: `STH_klingon_story.1005.c`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Our cranial ridges to be precise. The Human Augment DNA seems to overwrite the gene expressions that regulate this growth.

## Option 4 of 4: The risk is too great. Halt the trials.

Button text key: `STH_klingon_story.1005.d`

### Effects

- **Response text:** But \[Root.GetRulerTitle\], we were so close! Very well...

## Triggered By (1)

Events that fire this event:

- [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1003.md) (`STH_klingon_story.1003`) - via option 1 "Proceed with your original energy budget.", option 2 "Proceed with the extra energy."

## Triggers (1)

Events this event fires:

- [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`) - from option 1, option 2

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1000.md) (`STH_klingon_story.1000`)
- depth 1: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1001.md) (`STH_klingon_story.1001`)
- depth 1: [`STH_klingon_story.1002`](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1002.md)
- depth 2: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1003.md) (`STH_klingon_story.1003`)
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1005.md) (`STH_klingon_story.1005`) <- **this event**
- depth 3: [Incoming Transmission - Doctor Antaak](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1006.md) (`STH_klingon_story.1006`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1007.md) (`STH_klingon_story.1007`)
- depth 4: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1008.md) (`STH_klingon_story.1008`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1011.md) (`STH_klingon_story.1011`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1012.md) (`STH_klingon_story.1012`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1013.md) (`STH_klingon_story.1013`)
- depth 5: [Augmented Realities](https://www.stnewhorizons.org/ai/events/STH_klingon_story.1010.md) (`STH_klingon_story.1010`)

## Flags set by this event

`augmentVirus`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
