# A new Infester Spawned

- **Type:** Event
- **ID:** `STH_undine_story.37`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.37](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.37)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** A new Infester Spawned (text key `STH_undine_story.37.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_undine_bio` ([image](https://www.stnewhorizons.org/pictures/undine_bio.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our engineer drones wait with anticipation to see what emerges from the pod. Two cleamingand brand new Infester warships have been birthed from the pod. They will make a magnificent additions to our fleet. Our enemies will learn to fear us.

## Trigger Conditions

The event can only fire if:

- Has Relic: Undine Bio-Data Packet
- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"undine_vanguard"* is set
  - **Create a new fleet:**
    - **Settings:**
      - Can Upgrade: **yes**
      - Can Change Composition: **yes**
      - Can Change Leader: **yes**
      - Uses Naval Capacity: **yes**
    - **Effect:**
      - Transfer ownership to: Target "undine vanguard"
      - **Create a new ship:**
        - Random Existing Design: Bio-Infester
        - Name:
        - Graphical Culture: Undine 01
      - **Create a new ship:**
        - Random Existing Design: Bio-Infester
        - Name:
        - Graphical Culture: Undine 01
  - **The newly created fleet:**
    - **Set Location:**
      - **Target:** Root.capital_scope
      - +100 Distance
      - Angle:

## Options (1)

1. Welcome to the fleet.

## Option 1 of 1: Welcome to the fleet.

Button text key: `STH_undine_story.37.a`

### Effects

- Small Fixed Unity Reward: **yes**
- Set country flag *"undine_relic_2"*

### Flags set

`undine_relic_2`

## Triggered By (1)

Events that fire this event:

- [Bio-Packet Activated](https://www.stnewhorizons.org/ai/events/STH_undine_story.35.md) (`STH_undine_story.35`) - via option 1 "Stimulate Bio-Pod."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Bio-Packet Activated](https://www.stnewhorizons.org/ai/events/STH_undine_story.35.md) (`STH_undine_story.35`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Bio-Packet Activated](https://www.stnewhorizons.org/ai/events/STH_undine_story.35.md) (`STH_undine_story.35`)
- depth 1: [A new Behemoth Spawned](https://www.stnewhorizons.org/ai/events/STH_undine_story.36.md) (`STH_undine_story.36`)
- depth 1: [A new Infester Spawned](https://www.stnewhorizons.org/ai/events/STH_undine_story.37.md) (`STH_undine_story.37`) <- **this event**

## Flags set by this event

`undine_relic_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
