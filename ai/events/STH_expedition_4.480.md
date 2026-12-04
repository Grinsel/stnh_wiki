# Flagship 3-Year Mission Year 3: Knowledge

- **Type:** Event
- **ID:** `STH_expedition_4.480`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.480](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.480)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 3: Knowledge (text key `STH_expedition.480.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck1` ([image](https://www.stnewhorizons.org/pictures/holodeck1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Our Flagship has encountered a repository in space, containing many thousands of years worth of knowledge, we are being offered the opportunity to take a sample of this information back before the repository expires and explodes. Our officers advise that we could accept the offer or fall back and collect some rare materials from the wreckage of the ancient computer.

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

1. Accept the knowledge.
2. Wait for the resources.

## Option 1 of 2: Accept the knowledge.

Button text key: `STH_expedition.480.a`

### Effects

- Medium Fixed Unity Reward: **yes**
- **Add Stored Research:**
  - Type: Society
  - `amount = 150`
- **Target "sth expedition hero Leader 1":**
  - +500 Add Experience

## Option 2 of 2: Wait for the resources.

Button text key: `STH_expedition.480.b`

### Effects

- Gain Supplies +20, Kemocite +20, Pergium +50
- **Target "sth expedition hero Leader 1":**
  - +500 Add Experience

## Triggered By (2)

Events that fire this event:

- [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md) - via its own effects (not a specific option)
- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.478.md) (`STH_expedition_4.478`) - via option 1 "Attempt the deception."

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 3: Knowledge](https://www.stnewhorizons.org/ai/events/STH_expedition_4.480.md) (`STH_expedition_4.480`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
