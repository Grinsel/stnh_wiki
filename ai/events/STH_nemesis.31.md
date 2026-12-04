# The Reman Problem

- **Type:** Event
- **ID:** `STH_nemesis.31`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.31](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** The Reman Problem (text key `STH_nemesis.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_thalaronDevice` ([image](https://www.stnewhorizons.org/pictures/thalaronDevice.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Before any further discussion or argument could take place, a number of Senators and military leaders stand and make their way from the Romulan Senate room, clearly believing that the discussion was indeed over. Further indication that the Reman's were inferior and without the wit or wisdom to last within the complex and cut throat world of Romulan politics.

Just as \[Root.GetRulerTitle\] \[Root.GetRulerName\] was about to move onto to discuss a proposal from the delegation from Celus III, a small device left behind by one of the departed opens, sending a cascade of greenish energy particles over the room.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set

## Options (1)

1. What is the meaning of this...

## Option 1 of 1: What is the meaning of this...

Button text key: `STH_nemesis.31.a`

### Effects

- Trigger event [STH_nemesis.32](https://www.stnewhorizons.org/ai/events/STH_nemesis.32.md)

### Triggers events

- [The Reman's Revenge](https://www.stnewhorizons.org/ai/events/STH_nemesis.32.md) (`STH_nemesis.32`)

## Triggered By (1)

Events that fire this event:

- [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`) - via option 1 "Send them back to that black rock they came from."

## Triggers (1)

Events this event fires:

- [The Reman's Revenge](https://www.stnewhorizons.org/ai/events/STH_nemesis.32.md) (`STH_nemesis.32`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.31.md) (`STH_nemesis.31`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
