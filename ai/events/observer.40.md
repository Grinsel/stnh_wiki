# Invasion Defeated

- **Type:** Event
- **ID:** `observer.40`
- **Listed in:** [Events > observer](https://www.stnewhorizons.org/ai/events/groups/observer.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observer&selectedEvent=observer.40](https://www.stnewhorizons.org/events.html?namespace=observer&selectedEvent=observer.40)

## Properties

- **Event type:** Observer (`observer_event`)
- **Namespace:** `observer` (faction: generic, category: misc, 80 events)
- **Title:** Invasion Defeated (text key `crisis.1271.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_metropolis` ([image](https://www.stnewhorizons.org/pictures/metropolis.webp))
- **Source file:** `observer_events.txt`

## Description

The last vestiges of the extradimensional invaders have been wiped out, hopefully ridding the galaxy of this threat for good.

Sapients everywhere are celebrating the news of this great victory, safe at last in the knowledge that they won't be harvested as food by these strange energy creatures after all. Perhaps this is the beginning of a new era of galactic cooperation and friendship?

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

### Effects

- **Pick a random country:**
  - **Where:**
    - Is player-controlled
  - Trigger event [STH_andromeda.1271](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) after 4 days

### Triggers events

- [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`)

## Triggers (1)

Events this event fires:

- [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [`STH_andromeda.1269`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1269.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_andromeda.1269`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1269.md)
- depth 1: [Andromeda Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_andromeda.1271.md) (`STH_andromeda.1271`)
- depth 2: [The Future is safe](https://www.stnewhorizons.org/ai/events/STH_andromeda.9998.md) (`STH_andromeda.9998`)
- depth 2: [`STH_andromeda.1270`](https://www.stnewhorizons.org/ai/events/STH_andromeda.1270.md)
- depth 2: [Invasion Defeated](https://www.stnewhorizons.org/ai/events/observer.40.md) (`observer.40`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
