# Flagship 3-Year Mission Year 2: The Hunted

- **Type:** Event
- **ID:** `STH_expedition_4.472`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.472](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.472)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Flagship 3-Year Mission Year 2: The Hunted (text key `STH_expedition.472.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alien_planet` ([image](https://www.stnewhorizons.org/pictures/alien_planet.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

\[Root.GetRulerTitle\] \[Root.GetRulerName\] we have been contacted by a former soldier from the Tarsian War, who is requesting asylum within \[Root.GetName\], they claim that all former soldiers from the war have been locked away pending execution and that they just want the chance to live a life of their own. We could offer them an asylum within our systems, but doing so could anger the Angosians.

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

1. Offer Asylum.
2. Reject Asylum.

## Option 1 of 2: Offer Asylum.

Button text key: `STH_expedition.472.a`

### Effects

- Trigger event [STH_expedition_4.473](https://www.stnewhorizons.org/ai/events/STH_expedition_4.473.md) after 5 days

### Triggers events

- [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.473.md) (`STH_expedition_4.473`)

## Option 2 of 2: Reject Asylum.

Button text key: `STH_expedition.472.b`

## Triggered By (1)

Events that fire this event:

- [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.471.md) (`STH_expedition_4.471`) - via option 1 "OK."

## Triggers (1)

Events this event fires:

- [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.473.md) (`STH_expedition_4.473`) - from option 1

## Event Chain

Part of a chain of 50 events linked by triggering. Chain start: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Flagship 3-Year Mission Year 3: Trader](https://www.stnewhorizons.org/ai/events/STH_expedition.486.md) (`STH_expedition.486`)
- depth 1: [Flagship 3-Year Mission Year 3: Home](https://www.stnewhorizons.org/ai/events/STH_expedition.600.md) (`STH_expedition.600`)
- depth 2: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.482.md) (`STH_expedition_4.482`)
- depth 3: [Flagship 3-Year Mission Year 3: Attacked](https://www.stnewhorizons.org/ai/events/STH_expedition_4.481.md) (`STH_expedition_4.481`)
- depth 4: [`STH_expedition_4.420`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.420.md)
- depth 5: [Flagship 3-Year Mission Year 1: Planet Survey](https://www.stnewhorizons.org/ai/events/STH_expedition_4.430.md) (`STH_expedition_4.430`)
- depth 6: [`STH_expedition_4.415`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.415.md)
- depth 7: [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.471.md) (`STH_expedition_4.471`)
- depth 8: [Flagship 3-Year Mission Year 2: The Hunted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.472.md) (`STH_expedition_4.472`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
