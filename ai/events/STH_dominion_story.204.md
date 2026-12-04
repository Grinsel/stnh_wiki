# Vessel damaged whilst in the Gamma Quadrant

- **Type:** Event
- **ID:** `STH_dominion_story.204`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.204](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.204)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Vessel damaged whilst in the Gamma Quadrant (text key `STH_dominion_story.204.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Whilst engaging in operations within the Gamma Quadrant, one of our ships the \[dominion_fleet_target_1.GetName\] was attacked by unknown assailants, the ship took light damage in the hit and run attack and was unable to get a solid scan of the ships that attacked. One observer described 'bug-shaped' fighters that moved with dazzling speed and coordination.

## Trigger Conditions

The event can only fire if:

- Country flag *"dominionTarget"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"dominion_fleet_target"* is set
  - **Pick a random owned ship:**
    - **Where:**
      - **None of these:**
        - Ship flag *"legend_ship"* is set
        - Ship flag *"hero_ship"* is set
    - +40 Reduce Hp Percent
  - Remember this as target *"dominion_fleet_target_1"*
- **Target "the dominion":**
  - Trigger event [STH_dominion_story.205](https://www.stnewhorizons.org/ai/events/STH_dominion_story.205.md) after 5 days

## Options (2)

1. This is troubling.
2. We must investigate further.

## Option 1 of 2: This is troubling.

Button text key: `STH_dominion_story.204.a`

### Effects

- **If the following is true:**
  - **Not:** Country flag *"dom_target_1"* is set
- **Then do:**
  - Set country flag *"dom_target_1"* (360 days)
- **Otherwise:**
  - Set country flag *"dom_target_2"* (360 days)

### Flags set

`dom_target_1`, `dom_target_2`

## Option 2 of 2: We must investigate further.

Button text key: `STH_dominion_story.204.b`

### Shows if

The option is only shown if:

- **The owner:**
  - Country flag *"dom_target_2"* is set

### Effects

- Trigger event [STH_dominion_story.210](https://www.stnewhorizons.org/ai/events/STH_dominion_story.210.md) after 5 days

### Triggers events

- [Numerous ships missing or damaged in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.210.md) (`STH_dominion_story.210`)

## Triggered By (1)

Events that fire this event:

- [`STH_dominion_story.203`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.203.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Enemy Ship Ambushed](https://www.stnewhorizons.org/ai/events/STH_dominion_story.205.md) (`STH_dominion_story.205`) - from the event's own effects (not a specific option)
- [Numerous ships missing or damaged in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.210.md) (`STH_dominion_story.210`) - from option 2

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_dominion_story.200`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.200.md)
- depth 1: [Incursion into the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.201.md) (`STH_dominion_story.201`)
- depth 2: [Encroaching Threat from the Solids](https://www.stnewhorizons.org/ai/events/STH_dominion_story.232.md) (`STH_dominion_story.232`)
- depth 3: [`STH_dominion_story.203`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.203.md)
- depth 4: [Vessel damaged whilst in the Gamma Quadrant](https://www.stnewhorizons.org/ai/events/STH_dominion_story.204.md) (`STH_dominion_story.204`) <- **this event**

## Flags set by this event

`dom_target_1`, `dom_target_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
