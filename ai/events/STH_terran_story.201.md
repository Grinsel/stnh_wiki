# Red Matter

- **Type:** Event
- **ID:** `STH_terran_story.201`
- **Listed in:** [Events > STH_terran_story](https://www.stnewhorizons.org/ai/events/groups/sth-terran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.201](https://www.stnewhorizons.org/events.html?namespace=STH_terran_story&selectedEvent=STH_terran_story.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terran_story` (faction: mirror, category: story, 29 events)
- **Title:** Red Matter (text key `STH_terran_story.201.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `terran_room` ([image](https://www.stnewhorizons.org/pictures/terran_room.webp))
- **Source file:** `STH_terran_story_events.txt`

## Description

My, \[Root.Ruler.GetTitle\], I am your humble scientist \[terran_scientist.GetName\] and I believe I have uncovered a form of research that will grant us a huge boon over our enemies! I have picked up a strange energy called 'Red Matter' coming from \[terran_project_location.GetName\] and I believe I can harvest it for the Empire to help crush our foes!

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader Class: Scientist
    - Leader flag *"terran_scientist"* is set
  - Remember this as target *"terran_scientist"*
- **Pick a random system:**
  - **Where:**
    - Is owned by The root scope -> The owner
  - **The star system:**
    - **Random System Planet:**
      - **Where:**
        - Is Star: **yes**
      - Remember this globally as target *"terran_project_location"*
      - Set Carrier Flag: Terran Augment Invasion

## Options (4)

1. What is this Red Matter?
2. What are the risks?
3. Proceed with the project.
4. Shut the project down.

## Option 1 of 4: What is this Red Matter?

Button text key: `STH_terran_story.201.a`

### Effects

- **Response text:** I believe it is a powerful substance, which if harvested correctly could give us the power to destroy planets and sun's with ease.
- *Dialog only - no gameplay effects*

## Option 2 of 4: What are the risks?

Button text key: `STH_terran_story.201.b`

### Effects

- **Response text:** This substance is highly volatile, it could breach the dimensional barriers if not harvested correctly, but do not worry about that my Emperor.
- *Dialog only - no gameplay effects*

## Option 3 of 4: Proceed with the project.

Button text key: `STH_terran_story.201.c`

### Effects

- **Enable special project:**
  - Name: Red Matter Experiment
  - Location: Event Target:Terran Project Location

## Option 4 of 4: Shut the project down.

Button text key: `STH_terran_story.201.d`

## Triggered By (1)

Events that fire this event:

- [Scientists wants an audience](https://www.stnewhorizons.org/ai/events/STH_terran_story.200.md) (`STH_terran_story.200`) - via option 1 "Grant them an audience."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_traditions.61`](https://www.stnewhorizons.org/ai/events/STH_traditions.61.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_traditions.61`](https://www.stnewhorizons.org/ai/events/STH_traditions.61.md)
- depth 1: [Scientists wants an audience](https://www.stnewhorizons.org/ai/events/STH_terran_story.200.md) (`STH_terran_story.200`)
- depth 2: [Red Matter](https://www.stnewhorizons.org/ai/events/STH_terran_story.201.md) (`STH_terran_story.201`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
