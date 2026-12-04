# Tractable and Fertile

- **Type:** Event
- **ID:** `fircon.1256`
- **Listed in:** [Events > fircon](https://www.stnewhorizons.org/ai/events/groups/fircon.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1256](https://www.stnewhorizons.org/events.html?namespace=fircon&selectedEvent=fircon.1256)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `fircon` (faction: generic, category: misc, 18 events)
- **Title:** Tractable and Fertile (text key `fircon.1256.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_alien_cavemen` ([image](https://www.stnewhorizons.org/pictures/alien_cavemen.webp))
- **Source file:** `first_contact_dlc_events.txt`

## Description

The inhabitants of \[From.Owner.Capital.GetName\] have enhanced their agricultural skills through experimentation with nutrient-rich fertilizers. Their harvests are yielding higher quality produce and the health of their society is improving.

Given their rudimentary technology, this advancement in food production is remarkable. Obtaining a sample of the fertilizer should allow us to replicate the achievement on a wider scale.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"fircon_1255_fired"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"fircon_1255_fired"* (1800 days)
- Set country flag *"society_insights"*

## Options (2)

1. We will continue to monitor their efforts from a distance.
2. Send a team to obtain a sample.

## Option 1 of 2: We will continue to monitor their efforts from a distance.

Button text key: `fircon.1256.a`

### Effects

- **Add Observation Insight Effect:**
  - +1 VALUE
  - OUTPOST: Event Target:Pre Ftl Planet.Observation Outpost
- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 12`
  - `min = 250`
  - `max = 100000`

## Option 2 of 2: Send a team to obtain a sample.

Button text key: `fircon.1256.b`

### Effects

- **Add Observation Insight Effect:**
  - +1 VALUE
  - OUTPOST: Event Target:Pre Ftl Planet.Observation Outpost
- Tiny Fixed Food Reward: **yes**
- ***Behind the scenes:***
  - Trigger event [fircon.1257](https://www.stnewhorizons.org/ai/events/fircon.1257.md) after 360 days

### Triggers events

- [Tractable and Fertile: Samples Studied](https://www.stnewhorizons.org/ai/events/fircon.1257.md) (`fircon.1257`)

## Triggered By (1)

Events that fire this event:

- [`fircon.1255`](https://www.stnewhorizons.org/ai/events/fircon.1255.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Tractable and Fertile: Samples Studied](https://www.stnewhorizons.org/ai/events/fircon.1257.md) (`fircon.1257`) - from option 2

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`fircon.1255`](https://www.stnewhorizons.org/ai/events/fircon.1255.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`fircon.1255`](https://www.stnewhorizons.org/ai/events/fircon.1255.md)
- depth 1: [Tractable and Fertile](https://www.stnewhorizons.org/ai/events/fircon.1256.md) (`fircon.1256`) <- **this event**
- depth 2: [Tractable and Fertile: Samples Studied](https://www.stnewhorizons.org/ai/events/fircon.1257.md) (`fircon.1257`)

## Flags set by this event

`fircon_1255_fired`, `society_insights`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
