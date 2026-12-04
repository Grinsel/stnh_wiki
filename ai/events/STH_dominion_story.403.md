# Incoming Message!

- **Type:** Event
- **ID:** `STH_dominion_story.403`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.403](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.403)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Incoming Message! (text key `STH_dominion_story.403.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `deep_space9_room` ([image](https://www.stnewhorizons.org/pictures/deep_space9_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Attention Federation! I am Third Talak'talan of the Jem'Hadar I am here to tell you that we are holding \[gamma_quadrant_survey_leader.GetName\] as prisoners of the Jem'Hadar for the crime of trespassing into Dominion Territory. You may also consider us responsible for the loss of a number of freighters found within our space. They fought well for a spiritual people...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - **Not:** Has trait **Shapeshifter**
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 1000`
        - **The species:**
          - Species class is **Gene-Engineered**
    - Remember this globally as target *"ds9_jemhadar_leader"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"gamma_quadrant_survey_leader"* is set
  - Remember this as target *"gamma_quadrant_survey_leader"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Gamma Quadrant Survey Planet
  - Remember this as target *"gamma_quadrant_survey_planet"*

## Options (2)

1. We must rescue our people.
2. We cannot risk a conflict.

## Option 1 of 2: We must rescue our people.

Button text key: `STH_dominion_story.403.a`

### Effects

- **Enable special project:**
  - Name: Rescue our Crew
  - Location: Event Target:Gamma Quadrant Survey Planet

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 2 of 2: We cannot risk a conflict.

Button text key: `STH_dominion_story.403.b`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"gamma_quadrant_survey_leader"* is set
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"gamma_quadrant_survey_fleet"* is set
  - Destroy Fleet: This
- ***Behind the scenes:***
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: The Gamma Quadrant.
    - -25 Add Situation Progress
    - Set Situation Locked: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered By (1)

Events that fire this event:

- [Science team fail to check in](https://www.stnewhorizons.org/ai/events/STH_dominion_story.402.md) (`STH_dominion_story.402`) - via option 1 "Continue trying to reach them."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Science team fail to check in](https://www.stnewhorizons.org/ai/events/STH_dominion_story.402.md) (`STH_dominion_story.402`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Science team fail to check in](https://www.stnewhorizons.org/ai/events/STH_dominion_story.402.md) (`STH_dominion_story.402`)
- depth 1: [Incoming Message!](https://www.stnewhorizons.org/ai/events/STH_dominion_story.403.md) (`STH_dominion_story.403`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
