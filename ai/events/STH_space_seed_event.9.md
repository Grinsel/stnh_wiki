# Space Seed

- **Type:** Event
- **ID:** `STH_space_seed_event.9`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.9](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.9)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Space Seed (text key `STH_space_seed_event.9.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_4` ([image](https://www.stnewhorizons.org/pictures/spaceSeed4.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

Khan finally takes control of the \[Root.GetFleetName\] and maroons the remaining crew on a nearby habitable planet without any technology and barely enough supplies to last a standard month. As the \[Root.GetFleetName\] leave orbit, Captain \[Root.GetLeaderName\] vows revenge.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Kill leader:**
  - Class: Scientist
  - Show Notification: **no**
- **The fleet:**
  - Destroy Fleet: This

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The owner:**
  - Set country flag *"khan_alive"*
  - Gain Influence -75

### Flags set

`khan_alive`

## Triggered By (1)

Events that fire this event:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`) - via option 1 "Surrender the bridge."

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`)
- depth 2: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`)
- depth 3: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.7.md) (`STH_space_seed_event.7`)
- depth 4: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.71.md) (`STH_space_seed_event.71`)
- depth 5: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.72.md) (`STH_space_seed_event.72`)
- depth 6: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.73.md) (`STH_space_seed_event.73`)
- depth 7: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.9.md) (`STH_space_seed_event.9`) <- **this event**

## Flags set by this event

`khan_alive`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
