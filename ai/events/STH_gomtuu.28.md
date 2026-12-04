# Pirates defeated

- **Type:** Event
- **ID:** `STH_gomtuu.28`
- **Listed in:** [Events > STH_gomtuu](https://www.stnewhorizons.org/ai/events/groups/sth-gomtuu.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.28](https://www.stnewhorizons.org/events.html?namespace=STH_gomtuu&selectedEvent=STH_gomtuu.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_gomtuu` (faction: generic, category: misc, 34 events)
- **Title:** Pirates defeated (text key `STH_gomtuu.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:GomtuuPlanet`
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `STH_gomtuu_events.txt`

## Description

After a fierce battle the Gomtuu worshipping pirates have been defeated. We should take a look at their ships for any useful salvage.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_gomtuu_complete"*

## Options (1)

1. OK.

## Option 1 of 1: OK.

Button text key: `STH_gomtuu.28.a`

### Effects

- **The owner:**
  - Huge Plus Fixed Engineering Reward: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_gomtuu.27`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.27.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_gomtuu.27`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.27.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_gomtuu.27`](https://www.stnewhorizons.org/ai/events/STH_gomtuu.27.md)
- depth 1: [Pirates defeated](https://www.stnewhorizons.org/ai/events/STH_gomtuu.28.md) (`STH_gomtuu.28`) <- **this event**

## Flags set by this event

`sth_gomtuu_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
