# The Vaadwaur

- **Type:** Event
- **ID:** `STH_vaadwaur_story.122`
- **Listed in:** [Events > STH_vaadwaur_story](https://www.stnewhorizons.org/ai/events/groups/sth-vaadwaur-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_vaadwaur_story&selectedEvent=STH_vaadwaur_story.122](https://www.stnewhorizons.org/events.html?namespace=STH_vaadwaur_story&selectedEvent=STH_vaadwaur_story.122)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_vaadwaur_story` (faction: generic, category: story, 6 events)
- **Title:** The Vaadwaur (text key `STH_vaadwaur_story.122.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vaadwaurCity` ([image](https://www.stnewhorizons.org/pictures/vaadwaur_city.webp))
- **Source file:** `STH_vaadwaur_story_events.txt`

## Description

After accidentally triggering the revive sequence of two stasis pods, the occupants have identified themselves as \[vaadwaurLeader1.GetName\] and \[vaadwaurLeader2.GetName\] of the Vaadwaur. They claim to have been the victim of an extermination campaign against their species several centuries prior.

The revived Vaadwaur have offered their services to the \[Root.Owner.GetName\], and request that the rest of the survivors in stasis on the world are revived.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Site Progress Locked: **yes**
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: VaadwaurPrime
  - ***Behind the scenes:***
    - **Ensure Vaadwaur Exist:**
      - Homeworld: THIS
- **The owner:**
  - **Create a new leader:**
    - Name:
    - Species: Event Target:VaadwaurSpecies
    - Class: Commander
    - +3 Skill
  - **The newly created leader:**
    - Remember this as target *"vaadwaurLeader1"*
  - **Create a new leader:**
    - Name:
    - Species: Event Target:VaadwaurSpecies
    - Class: Scientist
    - +3 Skill
  - **The newly created leader:**
    - Remember this as target *"vaadwaurLeader2"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_vaadwaur_story.122.a`

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: VaadwaurPrime
  - **Repeat while:**
    - `count = 5`
    - Add deposit: **Underground Stasis Pods**
  - **Repeat while:**
    - `count = 4`
    - Add deposit: **Underground Hangar Bays**

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Site Progress Locked: **no**

## Triggered By (1)

Events that fire this event:

- [`STH_vaadwaur_story.120`](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.120.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_vaadwaur_story.120`](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.120.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_vaadwaur_story.120`](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.120.md)
- depth 1: [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.121.md) (`STH_vaadwaur_story.121`)
- depth 1: [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.122.md) (`STH_vaadwaur_story.122`) <- **this event**
- depth 1: [The Vaadwaur](https://www.stnewhorizons.org/ai/events/STH_vaadwaur_story.123.md) (`STH_vaadwaur_story.123`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
