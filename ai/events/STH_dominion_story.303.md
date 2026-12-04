# \[quadrant_invasion_gatekeeper.GetName\] joins the Dominion

- **Type:** Event
- **ID:** `STH_dominion_story.303`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.303](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.303)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** \[quadrant_invasion_gatekeeper.GetName\] joins the Dominion (text key `STH_dominion_story.303.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominion_ship` ([image](https://www.stnewhorizons.org/pictures/dominion.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

\[quadrant_invasion_gatekeeper.GetName\] have agreed to become the newest members of the mighty Dominion. We have send teams to help integrate them into the Dominion. This gives us free access via the wormhole into the depths of the Alpha Quadrant. Our root to war is now open.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_dominion"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"dominion_recruit"* is set
  - Remember this as target *"dominion_recruit"*
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - **Set Subject Of:**
      - Who: Event Target:The Dominion
      - Preset: Preset Dominion Member Human
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - **Set Subject Of:**
      - Who: Event Target:The Dominion
      - Preset: Dominion Member World

## Options (1)

1. Off to war!

## Option 1 of 1: Off to war!

Button text key: `STH_dominion_story.303.a`

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with Target "dominion recruit"
      - **None of these:**
        - Is the same as Target "dominion recruit"
    - Trigger event [STH_dominion_story.304](https://www.stnewhorizons.org/ai/events/STH_dominion_story.304.md) after 2 days

### Triggers events

- [\[dominion_recruit.GetName\] has joined the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.304.md) (`STH_dominion_story.304`)

## Triggered By (1)

Events that fire this event:

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`) - via option 4 "We shall join the Dominion."

## Triggers (1)

Events this event fires:

- [\[dominion_recruit.GetName\] has joined the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.304.md) (`STH_dominion_story.304`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 11: [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`)
- depth 12: [\[quadrant_invasion_gatekeeper.GetName\] joins the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.303.md) (`STH_dominion_story.303`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
