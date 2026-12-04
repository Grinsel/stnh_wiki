# Gomtuu Departs

- **Type:** Event
- **ID:** `STH_undine_story.2005`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2005](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.2005)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Gomtuu Departs (text key `STH_undine_story.2005.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_gomtuu` ([image](https://www.stnewhorizons.org/pictures/gomtuu.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Having chosen to leave the creature in peace, the Gomtuu begins its slow journey onwards to find its mate. As a parting gift the creature bestows a small gift on the Undine and adds the story to its long memory.

## Trigger Conditions

The event can only fire if:

- Fleet flag *"undine_gomtuu_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_undine_story.2005"*
- **Queue Actions:**
  - **Find Closest System:**
    - **Found System:**
      - Move To: THIS
  - **Effect:**
    - Id: STH Undine Story.2005.Effect.1
    - **ROOT:**
      - Delete Fleet: This
      - **The owner:**
        - Destroy country: yes

## Options (1)

1. So be it.

## Option 1 of 1: So be it.

Button text key: `STH_undine_story.2005.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - **Randomly choose one of:**
    - **30:**
      - Medium Fixed Engineering Reward: **yes**
    - **30:**
      - Medium Fixed Society Reward: **yes**
    - **30:**
      - Medium Fixed Physics Reward: **yes**
    - **30:**
      - Huge Plus Fixed Engineering Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2004.md) (`STH_undine_story.2004`) - via option 2 "It is not worth our interest."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2002.md) (`STH_undine_story.2002`)
- depth 1: [Communication from Gomtuu](https://www.stnewhorizons.org/ai/events/STH_undine_story.2003.md) (`STH_undine_story.2003`)
- depth 2: [Gomtuu Found](https://www.stnewhorizons.org/ai/events/STH_undine_story.2004.md) (`STH_undine_story.2004`)
- depth 3: [Gomtuu Departs](https://www.stnewhorizons.org/ai/events/STH_undine_story.2005.md) (`STH_undine_story.2005`) <- **this event**
- depth 3: [`STH_undine_story.2007`](https://www.stnewhorizons.org/ai/events/STH_undine_story.2007.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
