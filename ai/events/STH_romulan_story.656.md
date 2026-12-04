# Minefield

- **Type:** Event
- **ID:** `STH_romulan_story.656`
- **Listed in:** [Events > STH_romulan_story](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.656](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_story&selectedEvent=STH_romulan_story.656)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_romulan_story` (faction: romulan, category: story, 33 events)
- **Title:** Minefield (text key `STH_romulan_story.656.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulan_minefield` ([image](https://www.stnewhorizons.org/pictures/romulan_minefield.webp))
- **Source file:** `STH_romulan_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As \[minefield_leader.GetName\] investigates the mine attached to the hull, it is clear the ship is in serious trouble, strange Romulan glyphs appear to be counting down at an increasingly fast rate. With most options exhausted all that remains is for \[minefield_leader.GetName\] to attempt to diffuse the mine or for the Captain to sacrifice themselves by detaching the hull plating and manually pushing the mine away.

## Description variant 2 of 2

As \[minefield_leader.GetName\] investigates the mine attached to the hull, it is clear the ship is in serious trouble, strange alien glyphs appear to be counting down at an increasingly fast rate. With most options exhausted all that remains is for \[minefield_leader.GetName\] to attempt to diffuse the mine or for the Captain to sacrifice themselves by detaching the hull plating and manually pushing the mine away.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"minefield_leader"* is set
    - Remember this as target *"minefield_leader"*

## Options (2)

1. Attempt to diffuse the mine.
2. Detach the hull plating.

## Option 1 of 2: Attempt to diffuse the mine.

Button text key: `STH_romulan_story.656.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - **Modifier:**
        - `factor = 10`
        - **The leader:**
          - Is Hero: **yes**
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Has trait **Engineer**
      - **Modifier:**
        - `factor = 1.5`
        - **The leader:**
          - Has Total Skill: more than 3
      - Trigger event [STH_romulan_story.657](https://www.stnewhorizons.org/ai/events/STH_romulan_story.657.md) after 3 days
    - **35:**
      - **Modifier:**
        - `factor = 1.5`
        - **The leader:**
          - Has trait **Aggressive**
      - Trigger event [STH_romulan_story.658](https://www.stnewhorizons.org/ai/events/STH_romulan_story.658.md) after 3 days
    - **25:**
      - Trigger event [STH_romulan_story.659](https://www.stnewhorizons.org/ai/events/STH_romulan_story.659.md) after 3 days

### Triggers events

- [Mine diffused!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.657.md) (`STH_romulan_story.657`)
- [Mine explodes!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.658.md) (`STH_romulan_story.658`)
- [Mine explodes destroying the ship](https://www.stnewhorizons.org/ai/events/STH_romulan_story.659.md) (`STH_romulan_story.659`)

## Option 2 of 2: Detach the hull plating.

Button text key: `STH_romulan_story.656.b`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- +0.05 Reduce Hp Percent
- **The leader:**
  - **Kill leader:**
    - Show Notification: **yes**
- **If the following is true:**
  - **The owner:**
    - Has Established Contact: Event Target:Romulan Star Empire
- **Then do:**
  - **The owner:**
    - Apply opinion modifier *"opinion_insult"* towards Target "romulan star empire"

## Triggered By (1)

Events that fire this event:

- [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.653.md) (`STH_romulan_story.653`) - via option 1 "Send the Captain to the mine."

## Triggers (3)

Events this event fires:

- [Mine diffused!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.657.md) (`STH_romulan_story.657`) - from option 1
- [Mine explodes!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.658.md) (`STH_romulan_story.658`) - from option 1
- [Mine explodes destroying the ship](https://www.stnewhorizons.org/ai/events/STH_romulan_story.659.md) (`STH_romulan_story.659`) - from option 1

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [External threats to the Empire](https://www.stnewhorizons.org/ai/events/STH_romulan_story.650.md) (`STH_romulan_story.650`)
- depth 1: [Mysterious signal detected](https://www.stnewhorizons.org/ai/events/STH_romulan_story.651.md) (`STH_romulan_story.651`)
- depth 2: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.652.md) (`STH_romulan_story.652`)
- depth 3: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.653.md) (`STH_romulan_story.653`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.654.md) (`STH_romulan_story.654`)
- depth 4: [Enemy caught in minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.655.md) (`STH_romulan_story.655`)
- depth 4: [Minefield](https://www.stnewhorizons.org/ai/events/STH_romulan_story.656.md) (`STH_romulan_story.656`) <- **this event**
- depth 5: [Mine diffused!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.657.md) (`STH_romulan_story.657`)
- depth 5: [Mine explodes!](https://www.stnewhorizons.org/ai/events/STH_romulan_story.658.md) (`STH_romulan_story.658`)
- depth 5: [Mine explodes destroying the ship](https://www.stnewhorizons.org/ai/events/STH_romulan_story.659.md) (`STH_romulan_story.659`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
