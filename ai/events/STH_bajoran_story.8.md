# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.8`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.8](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theOrbOfProphecy2` ([image](https://www.stnewhorizons.org/pictures/theOrbOfProphecy2.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

Despite the lack of success so far, public participation in the hunt for the Orb of Prophecy has helped increase the computational capacity available to astrophysicists on \[Root.Capital.GetName\].

A third potential location for the Orb of Prophecy has been revealed, \[orbOfProphecy4Target.GetName\] - a gas giant in the \[orbOfProphecy2Target.Solar_System.GetName\] system. Fortunately it is believed that only one more viable target location remains uncalculated, leading many to suspect the hunt may soon be over.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any System:**
    - **Any System Planet:**
      - **Not:** The owner exists
      - Planet class is **Class J (Gas Giant)** OR Planet class is **Class S (Gas Supergiant)**
    - **Distance:**
      - Source: Root.Capital Scope.Solar System
      - Min Distance: at least 75
      - Max Distance: at most 300
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **Any System Planet:**
        - **Not:** The owner exists
        - Planet class is **Class J (Gas Giant)** OR Planet class is **Class S (Gas Supergiant)**
      - **Distance:**
        - Source: Root.Capital Scope.Solar System
        - Min Distance: at least 75
        - Max Distance: at most 300
    - **Random System Planet:**
      - **Where:**
        - **Not:** The owner exists
        - Planet class is **Class J (Gas Giant)** OR Planet class is **Class S (Gas Supergiant)**
      - Remember this globally as target *"orbOfProphecy4Target"*
- **Otherwise:**
  - **The capital planet -> The star system:**
    - **Closest System:**
      - +6 Min Steps
      - **Where:**
        - **Any System Planet:**
          - Planet class is **Class J (Gas Giant)** OR Planet class is **Class S (Gas Supergiant)**
      - **Random System Planet:**
        - **Where:**
          - Planet class is **Class J (Gas Giant)** OR Planet class is **Class S (Gas Supergiant)**
        - Remember this globally as target *"orbOfProphecy4Target"*

## Options (1)

1. Continue the expedition.

## Option 1 of 1: Continue the expedition.

Button text key: `STH_bajoran_story.8.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Engineering Research
  - `value = 18`
  - `min = 350`
  - `max = 100000`
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 48`
  - `min = 1000`
  - `max = 1000000`
- **Enable special project:**
  - Name: \[orbOfProphecy4Target.GetName\] Investigation
  - Location: Event Target:OrbOfProphecy4Target
  - Owner: Root

## Triggered By (1)

Events that fire this event:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.7.md) (`STH_bajoran_story.7`) - via option 1 "Understood."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.7.md) (`STH_bajoran_story.7`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.7.md) (`STH_bajoran_story.7`)
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.8.md) (`STH_bajoran_story.8`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
