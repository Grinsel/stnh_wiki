# Flagship 3-Year Mission Year 1: Diplomatic Envoy

- **Type:** Event
- **ID:** `STH_expedition_4.448`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.448](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.448)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 1: Diplomatic Envoy (text key `STH_expedition.448.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alien_planet` ([image](https://www.stnewhorizons.org/pictures/alien_planet.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

The fight is swift and brutal - the small alien attacks with the fury of a rabid bunny and the tenacity of an earth canine called a Chihuahua.

A series of bites to the legs of the captain quickly incapacitate them, forcing them to yield before any more injuries can be done. The captain reluctantly surrenders and agrees to leave the planet as soon as possible. The physical wounds will take time to heal, but the dented pride may take longer.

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

1. This has not gone well.

## Option 1 of 1: This has not gone well.

Button text key: `STH_expedition.448.a`

### Effects

- **Target "sth expedition hero Leader 1":**
  - -50 Add Experience
  - **Randomly choose one of:**
    - **70:**
    - **30:**
      - Gain trait: **Maimed**

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.446.md) (`STH_expedition_4.446`) - via option 2 "Accept the challenge."

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.410`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.410.md)
- depth 7: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.440.md) (`STH_expedition_4.440`)
- depth 8: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.446.md) (`STH_expedition_4.446`)
- depth 9: [Flagship 3-Year Mission Year 1: Diplomatic Envoy](https://www.stnewhorizons.org/ai/events/STH_expedition_4.448.md) (`STH_expedition_4.448`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
