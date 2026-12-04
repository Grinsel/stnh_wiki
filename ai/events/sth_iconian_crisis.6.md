# More Iconian Activity

- **Type:** Event
- **ID:** `sth_iconian_crisis.6`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.6](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** More Iconian Activity (text key `sth_iconian_crisis.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_iconiaPlanet2` ([image](https://www.stnewhorizons.org/pictures/iconiaPlanet2.webp))
- **Source file:** `STH_iconian_events.txt`

## Description

It can no longer be denied that this spate of new Iconian discoveries is most strange, the galactic community continues to be split between excitement and concern as these previously dormant ruins seem to be showing new signs of life.

## Options (1)

1. This is strange.

## Option 1 of 1: This is strange.

Button text key: `sth_iconian_crisis.6.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **Not:** Global flag *"iconian_investigation_wave_3"* is set
  - **Then do:**
    - Set global flag *"iconian_investigation_wave_3"*

### Flags set

`iconian_investigation_wave_3`

## Triggered By (1)

Events that fire this event:

- [`sth_iconian_crisis.5`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.5.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md); this event is at depth 5.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_iconian_crisis.1`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.1.md)
- depth 1: [Iconian Dig Sites](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.2.md) (`sth_iconian_crisis.2`)
- depth 2: [`sth_iconian_crisis.3`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.3.md)
- depth 3: [Further Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.4.md) (`sth_iconian_crisis.4`)
- depth 4: [`sth_iconian_crisis.5`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.5.md)
- depth 5: [More Iconian Activity](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.6.md) (`sth_iconian_crisis.6`) <- **this event**

## Flags set by this event

`iconian_investigation_wave_3`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
