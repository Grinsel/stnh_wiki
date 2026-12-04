# Flagship 3-Year Mission Year 2: Strange Events

- **Type:** Event
- **ID:** `STH_expedition_4.455`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.455](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.455)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: Strange Events (text key `STH_expedition.455.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lonelyAmong2` ([image](https://www.stnewhorizons.org/pictures/lonely_among2.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

Our expedition has come across an enormous cloud in space travelling at warp speed - a strange phenomenon! The Operations Officer has asked if a sensor sweep could be carried out.

Should we slow down and take a scan or carry on with the mission?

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

1. Take a scan.

## Option 1 of 1: Take a scan.

Button text key: `STH_expedition.455.a`

### Effects

- **Randomly choose one of:**
  - **30:**
    - Trigger event [STH_expedition_4.456](https://www.stnewhorizons.org/ai/events/STH_expedition_4.456.md) after 15 days (random delay up to 5 days)
  - **70:**
    - Trigger event [STH_expedition_4.457](https://www.stnewhorizons.org/ai/events/STH_expedition_4.457.md) after 15 days (random delay up to 5 days)

### Triggers events

- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.456.md) (`STH_expedition_4.456`)
- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.457.md) (`STH_expedition_4.457`)

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.456.md) (`STH_expedition_4.456`) - from option 1
- [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.457.md) (`STH_expedition_4.457`) - from option 1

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
- depth 7: [Flagship 3-Year Mission Year 2: Strange Events](https://www.stnewhorizons.org/ai/events/STH_expedition_4.455.md) (`STH_expedition_4.455`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
