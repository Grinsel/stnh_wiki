# The Abronath

- **Type:** Event
- **ID:** `STH_abronath.110`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.110](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** The Abronath (text key `STH_abronath.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_arming` ([image](https://www.stnewhorizons.org/pictures/abronath_arming.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

Study of the Abronath has successfully led to the first part being activated in the Abronath housing. Currently the device remains woefully underpowered, as we have been unable to reverse engineer the power source as it uses energy unlike any encountered previously, however our science divisions will continue to work diligently.

## Options (2)

1. Excellent.
2. Destroy the Abronath and learn what we can.

## Option 1 of 2: Excellent.

Button text key: `STH_abronath.110.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_abronath.111](https://www.stnewhorizons.org/ai/events/STH_abronath.111.md) after 350 days

### Triggers events

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.111.md) (`STH_abronath.111`)

## Option 2 of 2: Destroy the Abronath and learn what we can.

Button text key: `STH_abronath.110.b`

### Effects

- Remove Relic: Dormant Abronath
- Set country flag *"abronath_destroyed"*
- **Gain monthly resources (scaled):**
  - Resource: Engineering Research
  - `value = 12`
  - `min = 250`
  - `max = 100000`

### Flags set

`abronath_destroyed`

## Triggered By (1)

Events that fire this event:

- [Rebuild the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.101.md) (`STH_abronath.101`) - via option 1 "Give me regular updates."

## Triggers (1)

Events this event fires:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.111.md) (`STH_abronath.111`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Rebuild the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.101.md) (`STH_abronath.101`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rebuild the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.101.md) (`STH_abronath.101`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.110.md) (`STH_abronath.110`) <- **this event**
- depth 2: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.111.md) (`STH_abronath.111`)
- depth 3: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.112.md) (`STH_abronath.112`)
- depth 4: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.113.md) (`STH_abronath.113`)

## Flags set by this event

`abronath_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
