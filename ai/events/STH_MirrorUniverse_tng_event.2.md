# STH_MirrorUniverse_tng_event.2

- **Type:** Event
- **ID:** `STH_MirrorUniverse_tng_event.2`
- **Listed in:** [Events > STH_MirrorUniverse_tng_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-tng-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_tng_event&selectedEvent=STH_MirrorUniverse_tng_event.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_tng_event` (faction: mirror, category: misc, 44 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_MirrorUniverse_tng_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **30:**
    - Set country flag *"terran_empire_reborn_kirk"*
    - Trigger event [STH_MirrorUniverse_tng_event.3](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.3.md) after 2 days
  - **15:**
    - Set country flag *"terran_empire_reborn_harriman"*
    - Trigger event [STH_MirrorUniverse_tng_event.4](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.4.md) after 2 days
  - **25:**
    - Set country flag *"terran_empire_reborn_pike"*
    - Trigger event [STH_MirrorUniverse_tng_event.5](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.5.md) after 2 days
  - **30:**
    - Set country flag *"terran_empire_reborn_tilly"*
    - Trigger event [STH_MirrorUniverse_tng_event.6](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.6.md) after 2 days

## Triggered By (1)

Events that fire this event:

- [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`) - via option 1 "Bring them to me."

## Triggers (4)

Events this event fires:

- [Admiral Kirk!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.3.md) (`STH_MirrorUniverse_tng_event.3`) - from the event's own effects (not a specific option)
- [Admiral Harriman!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.4.md) (`STH_MirrorUniverse_tng_event.4`) - from the event's own effects (not a specific option)
- [Admiral Pike!](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.5.md) (`STH_MirrorUniverse_tng_event.5`) - from the event's own effects (not a specific option)
- [Captain Killy?](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.6.md) (`STH_MirrorUniverse_tng_event.6`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng_mu.11`](https://www.stnewhorizons.org/ai/events/STH_tng_mu.11.md)
- depth 4: [Mysterious Contact](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.1.md) (`STH_MirrorUniverse_tng_event.1`)
- depth 5: [`STH_MirrorUniverse_tng_event.2`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_tng_event.2.md) <- **this event**

## Flags set by this event

`terran_empire_reborn_harriman`, `terran_empire_reborn_kirk`, `terran_empire_reborn_pike`, `terran_empire_reborn_tilly`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
