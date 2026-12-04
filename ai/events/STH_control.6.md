# Trouble at Research Base

- **Type:** Event
- **ID:** `STH_control.6`
- **Listed in:** [Events > STH_control](https://www.stnewhorizons.org/ai/events/groups/sth-control.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.6](https://www.stnewhorizons.org/events.html?namespace=STH_control&selectedEvent=STH_control.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_control` (faction: generic, category: misc, 22 events)
- **Title:** Trouble at Research Base (text key `STH_control.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:ai_crisis_research_target_1`
- **Picture:** `sth_GFX_evt_control` ([image](https://www.stnewhorizons.org/pictures/control.webp))
- **Source file:** `STH_control_ai_events.txt`

## Description

One of our research stations that is focusing on the application of AI in our threat detection protocols has fallen silent, this base is manned by crew from our cover operations group Section 31 and is potentially a target from other powers in the sector looking to gain access to our top secret research. Provide whatever assistance is required.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"ai_crisis_research_target_1"* is set
  - Remember this globally as target *"ai_crisis_research_target"*

## Options (1)

1. Dispatch a ship.

## Option 1 of 1: Dispatch a ship.

Button text key: `STH_control.6.a`

### Effects

- **Enable special project:**
  - Name: Strange readings at Research Station
  - Location: Event Target:Ai Crisis Research Target 1
  - Owner: Root
- **If the following is true:**
  - **For any owned leader where:**
    - Leader Class: Legendary Leader
- **Then do:**
  - **Enable special project:**
    - Name: Strange readings at Research Station
    - Location: Event Target:Ai Crisis Research Target 1
    - Owner: Root

## Triggered By (1)

Events that fire this event:

- [`STH_control.5`](https://www.stnewhorizons.org/ai/events/STH_control.5.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_control.0`](https://www.stnewhorizons.org/ai/events/STH_control.0.md)
- depth 1: [Breakthrough in AI Tech](https://www.stnewhorizons.org/ai/events/STH_control.1.md) (`STH_control.1`)
- depth 2: [`STH_control.2`](https://www.stnewhorizons.org/ai/events/STH_control.2.md)
- depth 3: [Control Program](https://www.stnewhorizons.org/ai/events/STH_control.20.md) (`STH_control.20`)
- depth 3: [`STH_control.5`](https://www.stnewhorizons.org/ai/events/STH_control.5.md)
- depth 4: [Trouble at Research Base](https://www.stnewhorizons.org/ai/events/STH_control.6.md) (`STH_control.6`) <- **this event**
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.804.md) (`STH_federation_story.804`)
- depth 2: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.805.md) (`STH_federation_story.805`)
- depth 3: [The Mycelial Network](https://www.stnewhorizons.org/ai/events/STH_federation_story.803.md) (`STH_federation_story.803`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
