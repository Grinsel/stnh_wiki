# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.113`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.113](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_the_hundred_2` ([image](https://www.stnewhorizons.org/pictures/theHundred2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The morphogenic fluid has been confirmed as a lifeform after it appeared to reform itself into an imperfect replica of the lead xenobiologist assigned to the project.

The being appears to be trying to communicate with the research staff. The project overseer has requested the assignment of a xeno anthropological team.

**Condition** (this text is used if):

- **The owner:**
  - **None of the following:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
  - **Not:** Country flag *"found_changeling"* is set

## Description variant 2 of 2

The changeling has progressed well, having form itself into an imperfect replica of the lead xenobiologist assigned to the project.

The infant appears to be trying to communicate with the research staff. The project overseer has requested the assignment of a xeno anthropological team.

**Condition** (this text is used if):

- **The owner:**
  - **Any one of:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
    - Country flag *"found_changeling"* is set

## Options (2)

1. Assign a single xenoanthropologist.
2. Assign a full xenoanthropological team.

## Option 1 of 2: Assign a single xenoanthropologist.

Button text key: `STH_dominion_story.113.a`

### Effects

- **Enable special project:**
  - Name: Strange Fluid
  - Owner: Root
  - Location: Root.Capital Scope

## Option 2 of 2: Assign a full xenoanthropological team.

Button text key: `STH_dominion_story.113.b`

### Requires

The option can only be picked if:

- Has Minerals: Amount: at least 200
- Has Energy Credits: Amount: at least 200

### Effects

- **Enable special project:**
  - Name: Strange Fluid
  - Owner: Root
  - Location: Root.Capital Scope
- Gain Minerals -200, Energy Credits -200

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
