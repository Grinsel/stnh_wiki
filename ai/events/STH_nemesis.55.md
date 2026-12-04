# Reman freedom granted

- **Type:** Event
- **ID:** `STH_nemesis.55`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.55](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.55)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman freedom granted (text key `STH_nemesis.55.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_reman2` ([image](https://www.stnewhorizons.org/pictures/reman2.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

After many years of struggle the Reman's have forced their freedom from their Romulan oppressors and have been granted a small world of their own with the freedom to choose their own destiny.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"nemesis_reman_freedom_notified"* is set
- **None of the following:**
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"nemesis_reman_freedom_notified"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`) - via option 1 "Welcome to the Reman Free States."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`)
- depth 7: [Reman freedom granted](https://www.stnewhorizons.org/ai/events/STH_nemesis.55.md) (`STH_nemesis.55`) <- **this event**

## Flags set by this event

`nemesis_reman_freedom_notified`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
