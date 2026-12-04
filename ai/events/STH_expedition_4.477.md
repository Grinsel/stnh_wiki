# Flagship 3-Year Mission Year 2: Elementary

- **Type:** Event
- **ID:** `STH_expedition_4.477`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.477](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.477)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Elementary (text key `STH_expedition.477.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck1` ([image](https://www.stnewhorizons.org/pictures/holodeck1.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Recent shipboard activity has included the increasing use of a new holodeck program based on one of the 18th/19th centuries greatest fictional detectives, Sherlock Holmes. The programme has been designed to adapt and provide a villian worthy of the player. The crew are thoroughly enjoying the increasingly difficult stories and the devious arch villain Moriarty.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"expo_mission_in_a_bottle"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (2)

1. Let the crew enjoy themselves.
2. The crew should have more important things to do.

## Option 1 of 2: Let the crew enjoy themselves.

Button text key: `STH_expedition.477.a`

### Effects

- Trigger event [STH_expedition_4.478](https://www.stnewhorizons.org/ai/events/STH_expedition_4.478.md) after 5 days (random delay up to 2 days)
- **Target "sth expedition hero Leader 1":**
  - -100 Add Experience

### Triggers events

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.478.md) (`STH_expedition_4.478`)

## Option 2 of 2: The crew should have more important things to do.

Button text key: `STH_expedition.477.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.476`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.476.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.478.md) (`STH_expedition_4.478`) - from option 1

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 3: Knowledge](https://www.stnewhorizons.org/ai/events/STH_expedition_4.480.md) (`STH_expedition_4.480`)
- depth 6: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.478.md) (`STH_expedition_4.478`)
- depth 7: [Flagship 3-Year Mission Year 2: Elementary](https://www.stnewhorizons.org/ai/events/STH_expedition_4.477.md) (`STH_expedition_4.477`) <- **this event**

## Flags set by this event

`expo_mission_in_a_bottle`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
