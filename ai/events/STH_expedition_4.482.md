# Flagship 3-Year Mission Year 3: Attacked

- **Type:** Event
- **ID:** `STH_expedition_4.482`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.482](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.482)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 3: Attacked (text key `STH_expedition.482.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipAttacked` ([image](https://www.stnewhorizons.org/pictures/starshipAttacked.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

The aggressors were no match for the skill and power of our ship, we managed to make a statement against those who would challenge \[root.GetName\] and as an added bonus we were able to collect a decent amount of salvage from the wreckage of the destroyed ship. We should collect it before moving on with the mission.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"sth_expedition_recalled"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_expedition.482.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_expedition.600](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) after 400 days (random delay up to 20 days)
- **Target "sth expedition hero Leader 1":**
  - +500 Add Experience
- Small Fixed Alloys Reward: **yes**

### Triggers events

- [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`) - via option 1 "Engage the pirates."

## Triggers (1)

Events this event fires:

- [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`) - from option 1

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
