# The Abronath

- **Type:** Event
- **ID:** `STH_abronath.113`
- **Listed in:** [Events > STH_abronath](https://www.stnewhorizons.org/ai/events/groups/sth-abronath.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.113](https://www.stnewhorizons.org/events.html?namespace=STH_abronath&selectedEvent=STH_abronath.113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_abronath` (faction: generic, category: misc, 31 events)
- **Title:** The Abronath (text key `STH_abronath.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_abronath_full` ([image](https://www.stnewhorizons.org/pictures/abronath_full.webp))
- **Source file:** `STH_abronath_event.txt`

## Description

The Abronath is now complete, and the initial testing on organic matter has resulted in an extremely optimal annihilation of the bonds between all organic matter in a deadly airborne format. Simulations predict if the Abronath was released on an unprepared planet, it could annihilate the entire population rapidly.

## Options (3)

1. Excellent. Prepare it for deployment on our vessels.
2. Record it for study, then destroy it.
3. This is an abomination. Take it apart and destroy it.

## Option 1 of 3: Excellent. Prepare it for deployment on our vessels.

Button text key: `STH_abronath.113.a`

### Effects

- Remove Relic: Dormant Abronath
- Add Relic: The Abronath

## Option 2 of 3: Record it for study, then destroy it.

Button text key: `STH_abronath.113.b`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 96`
  - `min = 2000`
  - `max = 2000000`
- Remove Relic: Dormant Abronath
- Set country flag *"abronath_destroyed"*

### Flags set

`abronath_destroyed`

## Option 3 of 3: This is an abomination. Take it apart and destroy it.

Button text key: `STH_abronath.113.c`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Engineering Research
  - `value = 96`
  - `min = 2000`
  - `max = 2000000`
- Remove Relic: Dormant Abronath
- Set country flag *"abronath_destroyed"*

### Flags set

`abronath_destroyed`

## Triggered By (1)

Events that fire this event:

- [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.112.md) (`STH_abronath.112`) - via option 1 "Excellent."

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Rebuild the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.101.md) (`STH_abronath.101`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Rebuild the Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.101.md) (`STH_abronath.101`)
- depth 1: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.110.md) (`STH_abronath.110`)
- depth 2: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.111.md) (`STH_abronath.111`)
- depth 3: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.112.md) (`STH_abronath.112`)
- depth 4: [The Abronath](https://www.stnewhorizons.org/ai/events/STH_abronath.113.md) (`STH_abronath.113`) <- **this event**

## Flags set by this event

`abronath_destroyed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
