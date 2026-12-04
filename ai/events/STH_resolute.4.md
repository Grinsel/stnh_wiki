# Failed to make a breakthrough

- **Type:** Event
- **ID:** `STH_resolute.4`
- **Listed in:** [Events > STH_resolute](https://www.stnewhorizons.org/ai/events/groups/sth-resolute.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.4](https://www.stnewhorizons.org/events.html?namespace=STH_resolute&selectedEvent=STH_resolute.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_resolute` (faction: generic, category: misc, 17 events)
- **Title:** Failed to make a breakthrough (text key `STH_resolute.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_centaur_class` ([image](https://www.stnewhorizons.org/pictures/centaur_class.webp))
- **Source file:** `STH_resolute_events.txt`

## Description

I am frustrated to report that our tests on the purer form of Dilithium proved to be a failure, with instabilities forming in the warp matrix within minutes of the ship hitting warp 5.

It is back to the drawing board, and we should be glad that no one was injured as a result of this.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"resolute_science_leader"* is set
  - Remember this globally as target *"resolute_science_leader"*

## Options (1)

1. An expensive Failure.

## Option 1 of 1: An expensive Failure.

Button text key: `STH_resolute.4.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"resolute_science_leader"* is set
  - -200 Add Experience

## Triggered By (1)

Events that fire this event:

- [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.2.md) (`STH_resolute.2`) - via option 1 "The cost is worth the risk."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_resolute.1`](https://www.stnewhorizons.org/ai/events/STH_resolute.1.md)
- depth 1: [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.2.md) (`STH_resolute.2`)
- depth 2: [Warp Theory Breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.3.md) (`STH_resolute.3`)
- depth 2: [Failed to make a breakthrough](https://www.stnewhorizons.org/ai/events/STH_resolute.4.md) (`STH_resolute.4`) <- **this event**
- depth 2: [Scientist has gone missing](https://www.stnewhorizons.org/ai/events/STH_resolute.5.md) (`STH_resolute.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
