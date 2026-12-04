# Waiting in the Raptors Nest

- **Type:** Event
- **ID:** `STH_nemesis.36`
- **Listed in:** [Events > STH_nemesis](groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.36](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.36)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Waiting in the Raptors Nest (text key `STH_nemesis.36.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_romulus` ([image](https://www.stnewhorizons.org/pictures/romulus.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

On reaching the designated coordinates \[nemesis_leader.GetName\] and their crew have received no communications from Praetor Shinzon or from the Romulan government. The senior officers look out across the empty void, nervously awaiting a message from their hosts, keenly aware they are a long way from the protection of \[Root.GetName\].

## Options (1)

1. Continue to wait for a sign...

## Option 1 of 1: Continue to wait for a sign...

Button text key: `STH_nemesis.36.a`

### Effects

- Trigger event [STH_nemesis.37](STH_nemesis.37.md) after 3 days

### Triggers events

- [Out of the Shadows](STH_nemesis.37.md) (`STH_nemesis.37`)

## Triggers (1)

Events this event fires:

- [Out of the Shadows](STH_nemesis.37.md) (`STH_nemesis.37`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Waiting in the Raptors Nest](STH_nemesis.36.md) (`STH_nemesis.36`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Waiting in the Raptors Nest](STH_nemesis.36.md) (`STH_nemesis.36`) <- **this event**
- depth 1: [Out of the Shadows](STH_nemesis.37.md) (`STH_nemesis.37`)
- depth 2: [Nemesis](STH_nemesis.38.md) (`STH_nemesis.38`)
- depth 3: [Nemesis](STH_nemesis.39.md) (`STH_nemesis.39`)
- depth 4: [Nemesis](STH_nemesis.40.md) (`STH_nemesis.40`)
- depth 5: [Nemesis - Leader rescued!](STH_nemesis.41.md) (`STH_nemesis.41`)
- depth 5: [Nemesis - Rescue Failed](STH_nemesis.42.md) (`STH_nemesis.42`)

---

[Events index](index.md) | [All areas](../index.md)
