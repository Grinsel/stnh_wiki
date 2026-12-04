# Warp Theory Breakthrough

- **Type:** Event
- **ID:** `STH_resolute.3`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.3](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** Warp Theory Breakthrough (text key `STH_resolute.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_centaur_class` ([image](https://www.stnewhorizons.org/pictures/centaur_class.webp))
- **Source file:** `STH_resolute_events.txt`

## Description

Fabulous news, our tests have come back successful, the new purer Dilithium has proven to be effective and stable and should increase our ships speed by about 50%.

This is truly a fantastic day for field of warp propulsion.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"resolute_science_leader"* is set
  - Remember this globally as target *"resolute_science_leader"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"resolute_admiral_leader"* is set
  - Remember this globally as target *"resolute_admiral_leader"*

## Options (1)

1. You are a genius \[resolute_science_leader.GetName\]!

## Option 1 of 1: You are a genius \[resolute_science_leader.GetName\]!

Button text key: `STH_resolute.3.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"resolute_science_leader"* is set
  - +1701 Add Experience
- **Gain monthly resources (scaled):**
  - Resource: Dilithium
  - `value = 1`
  - `min = 5`
  - `max = 100`
- Set global flag *"sth_super_dilithium"*
- Set country flag *"sth_super_dilithium"*
- **If the following is true:**
  - **Not:** Has active modifier **Super-Dilithium Drive Integration**
- **Then do:**
  - Apply modifier **"Super-Dilithium Drive Integration"** for -1 days

### Flags set

`sth_super_dilithium`

## Triggered By (1)

Events that fire this event:

- [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.2.md) (`STH_resolute.2`) - via option 1 "The cost is worth the risk."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md)
- depth 1: [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.2.md) (`STH_resolute.2`)
- depth 2: [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.3.md) (`STH_resolute.3`) <- **this event**
- depth 2: [Failed to make a breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.4.md) (`STH_resolute.4`)
- depth 2: [Scientist has gone missing](https://www.stnewhorizons.org/ai/events/STH_resolute.5.md) (`STH_resolute.5`)

## Flags set by this event

`sth_super_dilithium`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
