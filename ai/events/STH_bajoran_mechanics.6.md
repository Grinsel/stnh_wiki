# Death of Vedek \[deadBajoranKai.GetName\]

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.6`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.6](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Death of Vedek \[deadBajoranKai.GetName\] (text key `STH_bajoran_mechanics.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

The \[Root.GetName\] mourns today as news spreads of the death of Vedek \[deadBajoranVedek.GetName\].

The Vedek Assembly will now convene to begin the process of selecting a replacement for \[deadBajoranVedek.GetName\], though many are open to nominations from the civilian administration.

## Options (1)

1. Allow Vedeks to choose among themselves.

## Option 1 of 1: Allow Vedeks to choose among themselves.

Button text key: `STH_bajoran_mechanics.6.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_bajoran_mechanics.9](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.9.md) after 30 days (random delay up to 6 days)

### Triggers events

- [Time to appoint a new Vedek to the Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.9.md) (`STH_bajoran_mechanics.9`)

## Triggered By (1)

Events that fire this event:

- [`STH_bajoran_mechanics.4`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.4.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Time to appoint a new Vedek to the Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.9.md) (`STH_bajoran_mechanics.9`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_bajoran_mechanics.4`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.4.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_bajoran_mechanics.4`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.4.md)
- depth 1: [Death of Vedek \[deadBajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.6.md) (`STH_bajoran_mechanics.6`) <- **this event**
- depth 2: [Time to appoint a new Vedek to the Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.9.md) (`STH_bajoran_mechanics.9`)
- depth 3: [Nominations to the Vedek Assembly](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.10.md) (`STH_bajoran_mechanics.10`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
