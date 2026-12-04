# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.111`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.111](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_the_hundred_2` ([image](https://www.stnewhorizons.org/pictures/theHundred2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Having been exposed to Kappa-band radiation, the morphogenic fluid has demonstrated what appears to be awareness of the stimuli. During the experiment the fluid appeared to create an elongated tendril which pushed the scientist conducting the experiment away from their console.

With the radiation removed, the fluid returned to its original state. Researchers believe the fluid to be a life form, and recommend bringing in a team of xenobiologists to complete the study.

**Condition** (this text is used if):

- **The owner:**
  - **None of the following:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
  - **Not:** Country flag *"found_changeling"* is set

## Description variant 2 of 2

Having been exposed to Kappa-band radiation, the changeling infant has demonstrated its first signs of awareness toward the stimuli. During the experiment the changeling created an elongated tendril which pushed the scientist conducting the experiment away from their console.

Researchers believe it is now time to bring in a team of xenobiologists to complete the next stage of the changeling's development.

**Condition** (this text is used if):

- **The owner:**
  - **Any one of:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
    - Country flag *"found_changeling"* is set

## Options (2)

1. Assign a single xenobiologist.
2. Assign a full team.

## Option 1 of 2: Assign a single xenobiologist.

Button text key: `STH_dominion_story.111.a`

### Effects

- **Enable special project:**
  - Name: Strange Fluid
  - Owner: Root
  - Location: Root.Capital Scope

## Option 2 of 2: Assign a full team.

Button text key: `STH_dominion_story.111.b`

### Requires

The option can only be picked if:

- Has Minerals: Amount: at least 200

### Effects

- **Enable special project:**
  - Name: Strange Fluid
  - Owner: Root
  - Location: Root.Capital Scope
- Medium Fixed Minerals Cost: **yes**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
