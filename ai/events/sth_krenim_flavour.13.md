# Year of Hell

- **Type:** Event
- **ID:** `sth_krenim_flavour.13`
- **Listed in:** [Events > sth_krenim_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-krenim-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.13](https://www.stnewhorizons.org/events.html?namespace=sth_krenim_flavour&selectedEvent=sth_krenim_flavour.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_krenim_flavour` (faction: generic, category: misc, 23 events)
- **Title:** Year of Hell (text key `sth_krenim_flavour.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_krenim_6` ([image](https://www.stnewhorizons.org/pictures/krenim_6.webp))
- **Source file:** `STH_krenim_flavour_events.txt`

## Description

Our analysis of the data suggests that the alien ship Voyager has finally managed to force and destroy the gunship built by Annorax into normal spacetime. We can not imagine another scenario that would have resulted in a complete restoration of the timeline we now know. None of our current scans show a trace of the timeline to which the logs refer. She completely collapsed. The launched, shielded buoys are the only records of their existence. Annorax himself has led a long and incredibly productive life and has peacefully died in his home on Kyana Prime nearly two hundred years ago, surrounded by his friends and family. Only those of us who know how sinister the other paths can be really appreciate the light we live in now.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"completed_year_of_hell"*

## Options (3)

1. Keep the data secret.
2. Use the data to advance our temporal research.
3. Let time be our teacher.

## Option 1 of 3: Keep the data secret.

Button text key: `sth_krenim_flavour.13.a`

### Effects

- End event chain: *"temp_probe_chain"*
- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 12`
  - `min = 150`
  - `max = 1000`

## Option 2 of 3: Use the data to advance our temporal research.

Button text key: `sth_krenim_flavour.13.b`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Physics Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- End event chain: *"temp_probe_chain"*

## Option 3 of 3: Let time be our teacher.

Button text key: `sth_krenim_flavour.13.c`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Society Research
  - `value = 24`
  - `min = 500`
  - `max = 1000000`
- End event chain: *"temp_probe_chain"*

## Triggered By (5)

Events that fire this event:

- [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`) - via option 1 "Send the additional data to the Temporal Defense Authority"
- [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.9.md) (`sth_krenim_flavour.9`) - via option 1 "Fascinating."
- [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.10.md) (`sth_krenim_flavour.10`) - via option 1 "Fascinating."
- [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.11.md) (`sth_krenim_flavour.11`) - via option 1 "Fascinating."
- [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.12.md) (`sth_krenim_flavour.12`) - via option 1 "Fascinating."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`)
- depth 1: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.13.md) (`sth_krenim_flavour.13`) <- **this event**
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.10.md) (`sth_krenim_flavour.10`)
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.11.md) (`sth_krenim_flavour.11`)
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.12.md) (`sth_krenim_flavour.12`)
- depth 2: [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.9.md) (`sth_krenim_flavour.9`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `temp_probe_chain`

- **Title:** none in the data
- **Counters:** `probes_searched` (goal 5)
- **Picture:** `sth_GFX_krenim_probe`
- **Source file:** `STH_krenim_event_chains.txt`
- **Other events referring to it (11):** [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.1.md) (`sth_krenim_flavour.1`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.3.md) (`sth_krenim_flavour.3`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.4.md) (`sth_krenim_flavour.4`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.5.md) (`sth_krenim_flavour.5`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.6.md) (`sth_krenim_flavour.6`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.7.md) (`sth_krenim_flavour.7`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.8.md) (`sth_krenim_flavour.8`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.9.md) (`sth_krenim_flavour.9`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.10.md) (`sth_krenim_flavour.10`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.11.md) (`sth_krenim_flavour.11`), [Year of Hell](https://www.stnewhorizons.org/ai/events/sth_krenim_flavour.12.md) (`sth_krenim_flavour.12`)

## Flags set by this event

`completed_year_of_hell`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
