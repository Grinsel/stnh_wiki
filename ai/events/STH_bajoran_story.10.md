# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.10`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_MirrorUniverse1` ([image](https://www.stnewhorizons.org/pictures/mirrorCrisis1.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

The last viable location of the subspace wake has been identified as no less than the \[orbOfProphecy5Target.GetName\] black hole.

Retrieval of the Orb may prove impossible if it has had the misfortune to drop below the event horizon...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any System:**
    - **Any System Planet:**
      - **Not:** The owner exists
      - Planet class is **Black Hole**
    - **Distance:**
      - Source: Root.Capital Scope.Solar System
      - Min Distance: at least 100
      - Max Distance: at most 350
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **Any System Planet:**
        - **Not:** The owner exists
        - Planet class is **Black Hole**
      - **Distance:**
        - Source: Root.Capital Scope.Solar System
        - Min Distance: at least 100
        - Max Distance: at most 350
    - **Random System Planet:**
      - **Where:**
        - **Not:** The owner exists
        - Planet class is **Black Hole**
      - Remember this globally as target *"orbOfProphecy5Target"*
- **Otherwise:**
  - **The capital planet -> The star system:**
    - **Closest System:**
      - +7 Min Steps
      - **Where:**
        - **Any System Planet:**
          - Planet class is **Black Hole**
      - **Random System Planet:**
        - **Where:**
          - Planet class is **Black Hole**
        - Remember this globally as target *"orbOfProphecy5Target"*

## Options (1)

1. Continue the expedition.

## Option 1 of 1: Continue the expedition.

Button text key: `STH_bajoran_story.10.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 48`
  - `min = 1000`
  - `max = 1000000`
- **Enable special project:**
  - Name: \[orbOfProphecy5Target.GetName\] Investigation
  - Location: Event Target:OrbOfProphecy5Target
  - Owner: Root

## Triggered By (1)

Events that fire this event:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.9.md) (`STH_bajoran_story.9`) - via option 1 "Understood."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.9.md) (`STH_bajoran_story.9`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.9.md) (`STH_bajoran_story.9`)
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.10.md) (`STH_bajoran_story.10`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
