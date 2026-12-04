# Planet Eater

- **Type:** Event
- **ID:** `STH_galactic_features.4`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.4](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Planet Eater (text key `STH_galactic_features.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_doomsday_lifeless` ([image](https://www.stnewhorizons.org/pictures/doomsdayLifeless.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The alien weapon has been in orbit of \[doomsdayMachineConsumingPlanet.GetName\] for some time now, slowly eating away at the exterior with an array of narrow tractor beams.

Our long range scans suggest the planet has been left with no surface atmosphere. The body has been rendered uninhabitable.

**Condition** (this text is used if):

- Country flag *"encounteredDoomsday"* is set

## Description variant 2 of 2

Our long range scans of \[doomsdayMachineConsumingPlanet.GetName\] suggest the planet has suffered a substantial reduction in mass.

\[Root.GetName\] strategists continue to urge the dispatch of a starship to investigate.

**Condition** (this text is used if):

- **Not:** Country flag *"encounteredDoomsday"* is set

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Country flag *"ignore_doomsday"* is set

## Options (2)

1. Understood.
2. This does not concern us...

## Option 1 of 2: Understood.

Button text key: `STH_galactic_features.4.a`

### Effects

- ***Behind the scenes:***

## Option 2 of 2: This does not concern us...

Button text key: `STH_galactic_features.4.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"ignore_doomsday"* (3650 days)

### Flags set

`ignore_doomsday`

## Triggered By (2)

Events that fire this event:

- [`STH_galactic_features.3`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md) - via its own effects (not a specific option)
- [`STH_galactic_features.30`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.30.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1.md) (`STH_galactic_features.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.1.md) (`STH_galactic_features.1`)
- depth 1: [Strange Readings](https://www.stnewhorizons.org/ai/events/STH_galactic_features.2.md) (`STH_galactic_features.2`)
- depth 1: [`STH_galactic_features.3`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.3.md)
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.4.md) (`STH_galactic_features.4`) <- **this event**
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.5.md) (`STH_galactic_features.5`)
- depth 2: [Planet Eater](https://www.stnewhorizons.org/ai/events/STH_galactic_features.6.md) (`STH_galactic_features.6`)
- depth 2: [`STH_galactic_features.30`](https://www.stnewhorizons.org/ai/events/STH_galactic_features.30.md)

## Flags set by this event

`ignore_doomsday`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
