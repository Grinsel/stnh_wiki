# Iconian Dig Sites

- **Type:** Event
- **ID:** `sth_iconian_crisis.2`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.2](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Iconian Dig Sites (text key `sth_iconian_crisis.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

There has been an unusual increase in new Iconian dig sites being discovered over the last few weeks, prompting huge excitement from our archeological societies who are flocking to their locations to see what new discoveries can be made regarding this long forgotten empire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"iconian_crisis_started"*

## Options (1)

1. Fascinating.

## Option 1 of 1: Fascinating.

Button text key: `sth_iconian_crisis.2.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_iconian_crisis.3](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.3.md) after 60 days (random delay up to 20 days)

### Triggers events

- [`sth_iconian_crisis.3`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.3.md)

## Triggered By (1)

Events that fire this event:

- [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`sth_iconian_crisis.3`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.3.md) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md)
- depth 1: [Iconian Dig Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.2.md) (`sth_iconian_crisis.2`) <- **this event**
- depth 2: [`sth_iconian_crisis.3`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.3.md)
- depth 3: [Further Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.4.md) (`sth_iconian_crisis.4`)
- depth 4: [`sth_iconian_crisis.5`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.5.md)
- depth 5: [More Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.6.md) (`sth_iconian_crisis.6`)

## Flags set by this event

`iconian_crisis_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
