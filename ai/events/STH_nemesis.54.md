# Reman freedom rejected

- **Type:** Event
- **ID:** `STH_nemesis.54`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.54](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.54)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman freedom rejected (text key `STH_nemesis.54.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_reman2` ([image](https://www.stnewhorizons.org/pictures/reman2.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Despite international pressure from multiple states the Romulan Empire has rejected the proposals to set the Reman's on Remus free. With all their options now exhausted the Remans must now resign themselves to remain second class citizens within the Empire.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - Country flag *"romulan_star_empire"* is set
  - Country flag *"the_borg_collective"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered By (1)

Events that fire this event:

- [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`) - via option 2 "We will support your independence."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`)
- depth 7: [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`)
- depth 8: [Reman freedom rejected](https://www.stnewhorizons.org/ai/events/STH_nemesis.54.md) (`STH_nemesis.54`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
