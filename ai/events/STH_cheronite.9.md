# The Last Battlefield

- **Type:** Event
- **ID:** `STH_cheronite.9`
- **Listed in:** [Events > STH_cheronite](https://www.stnewhorizons.org/ai/events/groups/sth-cheronite.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.9](https://www.stnewhorizons.org/events.html?namespace=STH_cheronite&selectedEvent=STH_cheronite.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_cheronite` (faction: generic, category: story, 10 events)
- **Title:** The Last Battlefield (text key `STH_cheronite.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:cheronite_capital_world`
- **Picture:** `GFX_evt_excavation_team` ([image](https://www.stnewhorizons.org/pictures/excavation_team.webp))
- **Source file:** `STH_cheronite_story_events.txt`

## Description

An away team led by Captain \[root.leader.GetName\] of the \[root.GetName\] has beamed down to the irradiated ruins of one of the major cities. After spending hours investigating what was left from the city archive, a member of the team accidently found a miraculously well-preserved data disk. Most of the information was corrupted, however it was possible to retrieve at least some of it.

From the disk \[root.leader.GetName\] had learned that the native people of Cheron were divided into two sub-species, their skin was exactly half-black and half-white, with some white on the right side and black on the left, and others the opposite. One of the sub-species had acquired supremacy and enslaved the other half of the population. Recently the oppressed part of the population has rebelled and the following civil war has completely destroyed their civilization.

## Options (1)

1. Terrible news...

## Option 1 of 1: Terrible news...

Button text key: `TERRIBLE`

### Effects

- **The owner:**
  - End event chain: *"last_battlefield_chain"*
  - **Gain monthly resources (scaled):**
    - Resource: Society Research
    - `value = 18`
    - `min = 350`
    - `max = 100000`
- **The leader:**
  - **If the following is true:**
    - Has trait **Resilient**
  - **Then do:**
    - Lose trait: **Resilient**
  - Gain trait: **Substance Abuser**
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_cheronite.11](https://www.stnewhorizons.org/ai/events/STH_cheronite.11.md)

### Triggers events

- [`STH_cheronite.11`](https://www.stnewhorizons.org/ai/events/STH_cheronite.11.md)

## Triggers (1)

Events this event fires:

- [`STH_cheronite.11`](https://www.stnewhorizons.org/ai/events/STH_cheronite.11.md) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.7.md) (`STH_cheronite.7`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.7.md) (`STH_cheronite.7`)
- depth 1: [`STH_cheronite.11`](https://www.stnewhorizons.org/ai/events/STH_cheronite.11.md)
- depth 2: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.10.md) (`STH_cheronite.10`)
- depth 2: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.8.md) (`STH_cheronite.8`)
- depth 2: [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.9.md) (`STH_cheronite.9`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `last_battlefield_chain`

- **Title:** none in the data
- **Picture:** `GFX_evt_nuclear_explosion`
- **Source file:** `STH_cheronite_event_chains.txt`
- **Other events referring to it (7):** [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.3.md) (`STH_cheronite.3`), [`STH_cheronite.4`](https://www.stnewhorizons.org/ai/events/STH_cheronite.4.md), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.5.md) (`STH_cheronite.5`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.6.md) (`STH_cheronite.6`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.7.md) (`STH_cheronite.7`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.8.md) (`STH_cheronite.8`), [The Last Battlefield](https://www.stnewhorizons.org/ai/events/STH_cheronite.10.md) (`STH_cheronite.10`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
