# STH_federation_story.1145

- **Type:** Event
- **ID:** `STH_federation_story.1145`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1145](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1145)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Fleet flag *"skorr_rebel_fleet"* is set
- **The owner:**
  - Country flag *"tchars_rebellion"* is set
  - Country flag *"skorr_jihad_crisis_resolved_peacefully"* is set
  - Country flag *"skorr_jihad_crisis_resolved_forcefully"* is set
  - Country flag *"skorr_jihad_crisis_war"* is set
- **Not:** Is In Combat:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Queue Actions:**
  - **Find Closest System:**
    - **Trigger:**
      - Id: STH Federation Story.1145.Trigger.1
      - **Any System Planet:**
        - The owner exists
        - **The owner:**
          - Is Hostile: Root.Owner
      - **Distance:**
        - Source: FROMFROM
        - Max Distance: at most 200
        - Min Distance: at least 0
    - **Found System:**
      - Move To: THIS
  - **Find Closest Planet:**
    - **Trigger:**
      - Id: STH Federation Story.1145.Trigger.2
      - The owner exists
      - **The owner:**
        - Is Hostile: Root.Owner
    - **Found Planet:**
      - Orbit Planet: THIS

## Triggered By (2)

Events that fire this event:

- [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`) - via its own effects (not a specific option)
- [`STH_federation_story.1146`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1146.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 47 events linked by triggering. Chain start: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1100.md) (`STH_federation_story.1100`)
- depth 1: [Soul of Alar](https://www.stnewhorizons.org/ai/events/STH_federation_story.1101.md) (`STH_federation_story.1101`)
- depth 2: [TChar's Jihad](https://www.stnewhorizons.org/ai/events/STH_federation_story.1144.md) (`STH_federation_story.1144`)
- depth 3: [`STH_federation_story.1145`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1145.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
