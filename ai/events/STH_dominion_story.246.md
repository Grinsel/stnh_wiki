# The Search

- **Type:** Event
- **ID:** `STH_dominion_story.246`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.246](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.246)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** The Search (text key `STH_dominion_story.246.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_fed_jemhadar_destroyed` ([image](https://www.stnewhorizons.org/pictures/fed_jemhadar_destroyed.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The Jem'Hadar fighter makes a destructive run towards \[jemhadar_target_ship.GetName\], the vessel's Warp engines are still damaged from the battle, and response time a fraction too slow.

The Jem'Hadar ship collides with \[jemhadar_target_ship.GetName\] destroying both ships in a firey explosion.

Is there no limit to what the Jem'Hadar will do in order to serve the Dominion?

## Options (1)

1. Get that fleet home.

## Option 1 of 1: Get that fleet home.

Button text key: `STH_dominion_story.246.a`

### Effects

- **Pick a random owned ship:**
  - **Where:**
    - Is Hero Ship: **no**
  - Remember this as target *"jemhadar_target_ship"*
  - Destroy Ship: THIS
- **The owner:**
  - Apply opinion modifier *"opinion_outraged"* towards Target "the dominion"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_story.247](https://www.stnewhorizons.org/ai/events/STH_dominion_story.247.md) after 2 days

### Triggers events

- [Ambush](https://www.stnewhorizons.org/ai/events/STH_dominion_story.247.md) (`STH_dominion_story.247`)

## Triggered By (1)

Events that fire this event:

- [Jem'Hadar Ambushed Defeated](https://www.stnewhorizons.org/ai/events/STH_dominion_story.244.md) (`STH_dominion_story.244`) - via option 1 "Evasive Maneuvers."

## Triggers (1)

Events this event fires:

- [Ambush](https://www.stnewhorizons.org/ai/events/STH_dominion_story.247.md) (`STH_dominion_story.247`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- depth 12: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- depth 13: [Jem'Hadar Ambushed Defeated](https://www.stnewhorizons.org/ai/events/STH_dominion_story.244.md) (`STH_dominion_story.244`)
- depth 14: [The Search](https://www.stnewhorizons.org/ai/events/STH_dominion_story.246.md) (`STH_dominion_story.246`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
