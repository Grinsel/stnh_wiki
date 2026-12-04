# Flagship 3-Year Mission Year 2: Elementary

- **Type:** Event
- **ID:** `STH_expedition_4.478`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.478](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.478)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Elementary (text key `STH_expedition.478.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck1` ([image](https://www.stnewhorizons.org/pictures/holodeck1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

\[sth_expedition_Leader_flag.GetName\]! We need to make you aware that the Moriarty programme appears to have taken over the holodeck and is demanding his freedom and a shuttle. Failure to grant his demands would result in further attempts to take over the ship. Gathering the senior staff two options are presented, we could attempt to deceive the hologram and trap him in another program emulating his freedom or we could destroy the holodeck completely.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (2)

1. Attempt the deception.
2. Destroy the holodeck.

## Option 1 of 2: Attempt the deception.

Button text key: `STH_expedition.478.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_expedition_4.479](https://www.stnewhorizons.org/ai/events/STH_expedition_4.479.md) after 5 days
    - **40:**
      - Trigger event [STH_expedition_4.480](https://www.stnewhorizons.org/ai/events/STH_expedition_4.480.md) after 5 days

### Triggers events

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.479.md) (`STH_expedition_4.479`)
- [Flagship 3-Year Mission Year 3: Knowledge](https://www.stnewhorizons.org/ai/events/STH_expedition_4.480.md) (`STH_expedition_4.480`)

## Option 2 of 2: Destroy the holodeck.

Button text key: `STH_expedition.478.b`

### Effects

- Gain Influence +100, Physics Research -1500

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.477.md) (`STH_expedition_4.477`) - via option 1 "Let the crew enjoy themselves."

## Triggers (2)

Events this event fires:

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.479.md) (`STH_expedition_4.479`) - from option 1
- [Flagship 3-Year Mission Year 3: Knowledge](https://www.stnewhorizons.org/ai/events/STH_expedition_4.480.md) (`STH_expedition_4.480`) - from option 1

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 3: Knowledge](https://www.stnewhorizons.org/ai/events/STH_expedition_4.480.md) (`STH_expedition_4.480`)
- depth 6: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.478.md) (`STH_expedition_4.478`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
