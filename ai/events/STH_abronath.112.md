# The Abronath

- **Type:** Event
- **ID:** `STH_abronath.112`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.112](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.112)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** The Abronath (text key `STH_abronath.112.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_arming` ([image](https://www.stnewhorizons.org/pictures/abronath_arming.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

Calibrations on the Abronath are continuing, with initial tests of the bioweapon resulting the creation of a vast airborne swarm of capable of devouring and breaking organic molecular bonds. Scientists predict another year will be required before it is complete.

## Options (2)

1. Excellent.
2. Destroy the Abronath and learn what we can.

## Option 1 of 2: Excellent.

Button text key: `STH_abronath.112.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_abronath.113](https://www.stnewhorizons.org/ai/events/STH_abronath.113.md) after 350 days

### Triggers events

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.113.md) (`STH_abronath.113`)

## Option 2 of 2: Destroy the Abronath and learn what we can.

Button text key: `STH_abronath.112.b`

### Effects

- Remove Relic: Dormant Abronath
- Set country flag *"abronath_destroyed"*
- **Gain monthly resources (scaled):**
  - Resource: Engineering Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`

### Flags set

`abronath_destroyed`

## Triggered By (1)

Events that fire this event:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.111.md) (`STH_abronath.111`) - via option 1 "Excellent."

## Triggers (1)

Events this event fires:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.113.md) (`STH_abronath.113`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Rebuild the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.101.md) (`STH_abronath.101`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rebuild the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.101.md) (`STH_abronath.101`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.110.md) (`STH_abronath.110`)
- depth 2: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.111.md) (`STH_abronath.111`)
- depth 3: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.112.md) (`STH_abronath.112`) <- **this event**
- depth 4: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.113.md) (`STH_abronath.113`)

## Flags set by this event

`abronath_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
