# The Changeling

- **Type:** Event
- **ID:** `STH_dominion_story.110`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.110](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Changeling (text key `STH_dominion_story.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_the_hundred_2` ([image](https://www.stnewhorizons.org/pictures/theHundred2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Facilities on \[Root.Capital.GetName\] have made some progress understanding the properties of the morphogenic fluid. It appears to contain neural-like properties in a highly distributed topology.

Exposure to various electromagnetic stimuli could be one path to a more fully analysis, however the equipment required is not standard issue.

**Condition** (this text is used if):

- **The owner:**
  - **None of the following:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
  - **Not:** Country flag *"found_changeling"* is set

## Description variant 2 of 2

Facilities on \[Root.Capital.GetName\] have made some progress eliciting a response from the infant changeling. It appears to have developed its neural-like properties to a level sufficient to be aware of its surroundings.

Exposure to various electromagnetic stimuli could help speed its development, however the equipment required is not standard issue.

**Condition** (this text is used if):

- **The owner:**
  - **Any one of:**
    - **For any country where:**
      - Is Changeling Empire: **yes**
      - Has communications with The root scope -> The owner
    - Country flag *"found_changeling"* is set

## Options (2)

1. Use what is currently available.
2. Fabricate the required equipment.

## Option 1 of 2: Use what is currently available.

Button text key: `STH_dominion_story.110.a`

### Effects

- **Enable special project:**
  - Name: Strange Fluid
  - Owner: Root
  - Location: Root.Capital Scope

## Option 2 of 2: Fabricate the required equipment.

Button text key: `STH_dominion_story.110.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 200

### Effects

- **Enable special project:**
  - Name: Strange Fluid
  - Owner: Root
  - Location: Root.Capital Scope
- Medium Fixed Energy Cost: **yes**

## Triggered By (2)

Events that fire this event:

- [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`) - via option 1 "Send to \[Root.Owner.Capital.GetName\] for study."
- [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.139.md) (`STH_dominion_story.139`) - via option 1 "Proceed."

## Event Chain

Part of a chain of 15 events linked by triggering. Chain start: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Anomalous Substance](https://www.stnewhorizons.org/ai/events/STH_dominion_story.102.md) (`STH_dominion_story.102`)
- depth 1: [The Changeling](https://www.stnewhorizons.org/ai/events/STH_dominion_story.110.md) (`STH_dominion_story.110`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
