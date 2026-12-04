# Flagship 3-Year Mission Year 2: The Hunted

- **Type:** Event
- **ID:** `STH_expedition_4.473`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.473](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.473)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: The Hunted (text key `STH_expedition.473.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipAttacked` ([image](https://www.stnewhorizons.org/pictures/starshipAttacked.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

As suspected granting asylum to the former solder has angered the Angosians, who are demanding the return of their former soldier. Failing to do so will result in retribution.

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

1. Raise Shields.

## Option 1 of 1: Raise Shields.

Button text key: `STH_expedition.473.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_expedition_4.474](https://www.stnewhorizons.org/ai/events/STH_expedition_4.474.md) after 5 days
    - **40:**
      - Trigger event [STH_expedition_4.475](https://www.stnewhorizons.org/ai/events/STH_expedition_4.475.md) after 5 days

### Triggers events

- [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.474.md) (`STH_expedition_4.474`)
- [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.475.md) (`STH_expedition_4.475`)

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.472.md) (`STH_expedition_4.472`) - via option 1 "Offer Asylum."

## Triggers (2)

Events this event fires:

- [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.474.md) (`STH_expedition_4.474`) - from option 1
- [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.475.md) (`STH_expedition_4.475`) - from option 1

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md)
- depth 7: [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.471.md) (`STH_expedition_4.471`)
- depth 8: [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.472.md) (`STH_expedition_4.472`)
- depth 9: [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.473.md) (`STH_expedition_4.473`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
