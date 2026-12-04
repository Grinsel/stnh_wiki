# Mysterious Contact

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.1`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.1](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** Mysterious Contact (text key `STH_MirrorUniverse_tng_event.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_defiant_destroy_vulcans` ([image](https://www.stnewhorizons.org/pictures/defiant_destroy_vulcans.webp))
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Description

My Lord, our sensor outposts have received the inbound message from a source many of us thought lost before the fall of the Empire.

They are asking for you by name.

## Trigger Conditions

The event can only fire if:

- Country flag *"terran_empire"* is set
- Years passed: at least 1

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Give Technology:**
  - Tech: The NX Project
  - Message: **no**

## Options (1)

1. Bring them to me.

## Option 1 of 1: Bring them to me.

Button text key: `STH_MirrorUniverse_tng_event.1.a`

### Effects

- Trigger event [STH_MirrorUniverse_tng_event.2](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md) after 2 days

### Triggers events

- [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md)

## Triggered By (1)

Events that fire this event:

- [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- depth 4: [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
