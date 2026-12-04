# Scientist Found Dead

- **Type:** Event
- **ID:** `observation.102`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.102](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.102)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Scientist Found Dead (text key `observation.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_alien_nature` ([image](https://www.stnewhorizons.org/pictures/alien_nature.webp))
- **Source file:** `observation_events.txt`

## Description

We have finally recovered the body of the missing scientist on \[pre_ftl_planet.GetName\]... or what remained of it, at any rate. It looks like \[missing_scientist.GetHeShe\] fell victim to a large, indigenous predator. An unfortunate loss to our science team, but at least the \[GetPreFTLLowerPlural\] are still oblivious to our presence.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **no**
- **Target "pre ftl country":**
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: Technological Progression
    - Remove Situation Flag: Has Ongoing Observation Event Chain

## Options (1)

1. The directive has been upheld.

## Option 1 of 1: The directive has been upheld.

Button text key: `observation.102.a`

### Effects

- Apply modifier **"Loss of Personnel"** for 360 days

## Triggered By (1)

Events that fire this event:

- [Missing Scientist](https://www.stnewhorizons.org/ai/events/observation.101.md) (`observation.101`) - via option 1 "Keep up the search."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.100`](https://www.stnewhorizons.org/ai/events/observation.100.md)
- depth 1: [Missing Scientist](https://www.stnewhorizons.org/ai/events/observation.101.md) (`observation.101`)
- depth 2: [Scientist Found Dead](https://www.stnewhorizons.org/ai/events/observation.102.md) (`observation.102`) <- **this event**
- depth 2: [Strange Reports from \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.103.md) (`observation.103`)
- depth 3: [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.104.md) (`observation.104`)
- depth 4: [Rogue Scientist Consolidates Power](https://www.stnewhorizons.org/ai/events/observation.105.md) (`observation.105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
