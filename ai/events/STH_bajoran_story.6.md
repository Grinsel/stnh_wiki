# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.6`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.6](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless3` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless3.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

A second potential location for the Orb of Prophecy has been identified by astrophysicists on \[Root.Capital.GetName\].

Light years away in the \[orbOfProphecy3Target.Solar_System.GetName\] system, a barren world may hold the Prophets' gift.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any System:**
    - **Any System Planet:**
      - **Not:** The owner exists
      - Planet class is **Class D (Geomorteus)**
    - **Distance:**
      - Source: Root.Capital Scope.Solar System
      - Min Distance: at least 50
      - Max Distance: at most 250
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **Any System Planet:**
        - **Not:** The owner exists
        - Planet class is **Class D (Geomorteus)**
      - **Distance:**
        - Source: Root.Capital Scope.Solar System
        - Min Distance: at least 50
        - Max Distance: at most 250
    - **Random System Planet:**
      - **Where:**
        - **Not:** The owner exists
        - Planet class is **Class D (Geomorteus)**
      - Remember this globally as target *"orbOfProphecy3Target"*
- **Otherwise:**
  - **The capital planet -> The star system:**
    - **Closest System:**
      - +6 Min Steps
      - **Where:**
        - **Any System Planet:**
          - Planet class is **Class D (Geomorteus)**
      - **Random System Planet:**
        - **Where:**
          - Planet class is **Class D (Geomorteus)**
        - Remember this globally as target *"orbOfProphecy3Target"*

## Options (1)

1. Continue the expedition.

## Option 1 of 1: Continue the expedition.

Button text key: `STH_bajoran_story.6.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- **Enable special project:**
  - Name: \[orbOfProphecy3Target.GetName\] Investigation
  - Location: Event Target:OrbOfProphecy3Target
  - Owner: Root

## Triggered By (1)

Events that fire this event:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.5.md) (`STH_bajoran_story.5`) - via option 1 "Understood."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.5.md) (`STH_bajoran_story.5`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.5.md) (`STH_bajoran_story.5`)
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.6.md) (`STH_bajoran_story.6`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
