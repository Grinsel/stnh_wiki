# Flagship 3-Year Mission Year 2: Primitive Culture

- **Type:** Event
- **ID:** `STH_expedition_4.465`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.465](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.465)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Primitive Culture (text key `STH_expedition.465.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_talax` ([image](https://www.stnewhorizons.org/pictures/talax.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Our long range scans have found a pre-warp culture, our on-board anthropologists would like to take a closer look as this will provide an excellent insight into our own history, we must ensure that the Prime Directive is followed, but we maybe able to view a glimpse of our own development and further our research into this area.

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

1. Let's investigate.
2. Ignore.

## Option 1 of 2: Let's investigate.

Button text key: `STH_expedition.465.a`

### Effects

- **Randomly choose one of:**
  - **70:**
    - *Log: "STH_expedition.466 - OK"*
    - Trigger event [STH_expedition_4.466](https://www.stnewhorizons.org/ai/events/STH_expedition_4.466.md) after 5 days (random delay up to 1 days)
  - **30:**
    - *Log: "STH_expedition.467 - Disastor"*
    - Trigger event [STH_expedition_4.467](https://www.stnewhorizons.org/ai/events/STH_expedition_4.467.md) after 5 days (random delay up to 1 days)

### Triggers events

- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.466.md) (`STH_expedition_4.466`)
- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.467.md) (`STH_expedition_4.467`)

## Option 2 of 2: Ignore.

Button text key: `STH_expedition.465.b`

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.466.md) (`STH_expedition_4.466`) - from option 1
- [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.467.md) (`STH_expedition_4.467`) - from option 1

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md)
- depth 7: [Flagship 3-Year Mission Year 2: Primitive Culture](https://www.stnewhorizons.org/ai/events/STH_expedition_4.465.md) (`STH_expedition_4.465`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
