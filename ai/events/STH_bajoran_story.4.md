# The Orb of Prophecy

- **Type:** Event
- **ID:** `STH_bajoran_story.4`
- **Listed in:** [Events > STH_bajoran_story](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.4](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_story&selectedEvent=STH_bajoran_story.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_story` (faction: bajoran, category: story, 44 events)
- **Title:** The Orb of Prophecy (text key `STH_bajoran_story.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_theSwordOfKahless6` ([image](https://www.stnewhorizons.org/pictures/theSwordOfKahless6.webp))
- **Source file:** `STH_bajoran_story_events.txt`

## Description

The analysis of the Denorios subspace wake has proven more difficult than expected, as a number of possible end-points are implied by the data collected so far.

While it will take several decades to resolve all possible variations, the first candidate has been identified:

\[orbOfProphecy2Target.GetName\], an arid world light years away in the \[orbOfProphecy2Target.Solar_System.GetName\] system.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any System:**
    - **Any System Planet:**
      - **Not:** The owner exists
      - Planet class is **Class M (Arid)** OR Planet class is **Class M-H (Torrid)**
    - **Distance:**
      - Source: Root.Capital Scope.Solar System
      - Min Distance: at least 50
      - Max Distance: at most 200
- **Then do:**
  - **Pick a random system:**
    - **Where:**
      - **Any System Planet:**
        - **Not:** The owner exists
        - Planet class is **Class M (Arid)** OR Planet class is **Class M-H (Torrid)**
      - **Distance:**
        - Source: Root.Capital Scope.Solar System
        - Min Distance: at least 50
        - Max Distance: at most 200
    - **Random System Planet:**
      - **Where:**
        - **Not:** The owner exists
        - Planet class is **Class M (Arid)** OR Planet class is **Class M-H (Torrid)**
      - Remember this globally as target *"orbOfProphecy2Target"*
- **Otherwise:**
  - **The capital planet -> The star system:**
    - **Closest System:**
      - +5 Min Steps
      - **Where:**
        - **Any System Planet:**
          - Planet class is **Class M (Arid)** OR Planet class is **Class M-H (Torrid)**
      - **Random System Planet:**
        - **Where:**
          - Planet class is **Class M (Arid)** OR Planet class is **Class M-H (Torrid)**
        - Remember this globally as target *"orbOfProphecy2Target"*

## Options (1)

1. Dispatch an expedition.

## Option 1 of 1: Dispatch an expedition.

Button text key: `STH_bajoran_story.4.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Physics Research
  - `value = 18`
  - `min = 350`
  - `max = 100000`
- **Enable special project:**
  - Name: \[orbOfProphecy2Target.GetName\] Investigation
  - Location: Event Target:OrbOfProphecy2Target
  - Owner: Root

## Triggered By (1)

Events that fire this event:

- [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.3.md) (`STH_bajoran_story.3`) - via option 1 "Analyse the subspace wake."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.3.md) (`STH_bajoran_story.3`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.3.md) (`STH_bajoran_story.3`)
- depth 1: [The Orb of Prophecy](https://www.stnewhorizons.org/ai/events/STH_bajoran_story.4.md) (`STH_bajoran_story.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
