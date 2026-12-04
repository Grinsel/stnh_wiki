# Borg Cube

- **Type:** Event
- **ID:** `STH_borg_crisis.250`
- **Listed in:** [Events > STH_borg_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-borg-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.250](https://www.stnewhorizons.org/events.html?namespace=STH_borg_crisis&selectedEvent=STH_borg_crisis.250)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_crisis` (faction: borg, category: crisis, 14 events)
- **Title:** Borg Cube (text key `STH_borg_crisis.250.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_borg_crisis.txt`

## Description

The gigantic cube continues to assault \[borgAssimilatingPlanet.GetName\], decimating the population.

Our long range scans suggest the planet's atmosphere has been terraformed into one with high concentrations of fluorine, carbon monoxide and methane.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- **Not:** Country flag *"ignore_borg"* is set

## Options (2)

1. Who will be next?
2. None of our concern.

## Option 1 of 2: Who will be next?

Button text key: `STH_borg_crisis.250.a`

### Effects

- ***Behind the scenes:***

## Option 2 of 2: None of our concern.

Button text key: `STH_borg_crisis.250.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"ignore_borg"* (3650 days)

### Flags set

`ignore_borg`

## Triggered By (1)

Events that fire this event:

- [`STH_borg_crisis.230`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.230.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg_crisis.229`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.229.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg_crisis.229`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.229.md)
- depth 1: [`STH_borg_crisis.230`](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.230.md)
- depth 2: [Borg Cube](https://www.stnewhorizons.org/ai/events/STH_borg_crisis.250.md) (`STH_borg_crisis.250`) <- **this event**

## Flags set by this event

`ignore_borg`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
