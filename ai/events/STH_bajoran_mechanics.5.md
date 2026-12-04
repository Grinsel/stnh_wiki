# Death of Kai \[deadBajoranKai.GetName\]

- **Type:** Event
- **ID:** `STH_bajoran_mechanics.5`
- **Listed in:** [Events > STH_bajoran_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-bajoran-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.5](https://www.stnewhorizons.org/events.html?namespace=STH_bajoran_mechanics&selectedEvent=STH_bajoran_mechanics.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_bajoran_mechanics` (faction: bajoran, category: misc, 36 events)
- **Title:** Death of Kai \[deadBajoranKai.GetName\] (text key `STH_bajoran_mechanics.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_vedekAssembly` ([image](https://www.stnewhorizons.org/pictures/vedekAssembly.webp))
- **Source file:** `STH_bajoran_mechanics_events.txt`

## Description

The entire \[Root.GetName\] mourns today as news spreads of the death of Kai \[deadBajoranKai.GetName\].

The Vedek Assembly will now convene to begin the process of selecting a new Kai.

## Options (1)

1. Walk with the Prophets, \[deadBajoranKai.GetName\].

## Option 1 of 1: Walk with the Prophets, \[deadBajoranKai.GetName\].

Button text key: `STH_bajoran_mechanics.5.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - Set country flag *"pending_election_of_kai"* (75 days)
  - Trigger event [STH_bajoran_mechanics.8](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.8.md) after 60 days (random delay up to 12 days)
- Remove Saved Leader: DeadBajoranKai

## Triggered By (1)

Events that fire this event:

- [`STH_bajoran_mechanics.3`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.3.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Time for the Vedeks to Elect a new Kai](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.8.md) (`STH_bajoran_mechanics.8`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_bajoran_mechanics.3`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_bajoran_mechanics.3`](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.3.md)
- depth 1: [Death of Kai \[deadBajoranKai.GetName\]](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.5.md) (`STH_bajoran_mechanics.5`) <- **this event**
- depth 2: [Time for the Vedeks to Elect a new Kai](https://www.stnewhorizons.org/ai/events/STH_bajoran_mechanics.8.md) (`STH_bajoran_mechanics.8`)

## Flags set by this event

`pending_election_of_kai`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
