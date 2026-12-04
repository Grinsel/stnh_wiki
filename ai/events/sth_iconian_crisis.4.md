# Further Iconian Activity

- **Type:** Event
- **ID:** `sth_iconian_crisis.4`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.4](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** Further Iconian Activity (text key `sth_iconian_crisis.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet2` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet2.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

Reports continued to come in regarding the increased activity around existing and previously undiscovered Iconian sites, and while many scientists are thoroughly excited by these finds, there are a few who are now questioning ... why now?

## Options (1)

1. Continue to investigate.

## Option 1 of 1: Continue to investigate.

Button text key: `sth_iconian_crisis.4.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_iconian_crisis.5](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.5.md) after 30 days (random delay up to 10 days)

### Triggers events

- [`sth_iconian_crisis.5`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.5.md)

## Triggered By (1)

Events that fire this event:

- [`sth_iconian_crisis.3`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.3.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`sth_iconian_crisis.5`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.5.md) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md)
- depth 1: [Iconian Dig Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.2.md) (`sth_iconian_crisis.2`)
- depth 2: [`sth_iconian_crisis.3`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.3.md)
- depth 3: [Further Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.4.md) (`sth_iconian_crisis.4`) <- **this event**
- depth 4: [`sth_iconian_crisis.5`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.5.md)
- depth 5: [More Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.6.md) (`sth_iconian_crisis.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
