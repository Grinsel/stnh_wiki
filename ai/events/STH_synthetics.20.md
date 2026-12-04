# \[admonition_scientist_exile_2.GetName\] recruited

- **Type:** Event
- **ID:** `STH_synthetics.20`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.20](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** \[admonition_scientist_exile_2.GetName\] recruited (text key `STH_synthetics.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pirateParty` ([image](https://www.stnewhorizons.org/pictures/pirateParty.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description

The mission was a success! The crew posing as a group of mercenaries were able to arrange a meeting with the slaver leader under the guise of slave traders looking to purchase workers for a mining operation.

During their exile it appears that the scientist had run up huge debts in a bid to continue the research they had been doing prior to their flight from our service. The cunning of \[la_sirena_crew_leader.GetName\] and the crew have managed to rescue \[admonition_scientist_exile_2.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"la_sirena_crew_scientist_1"*
- Set variable *"la_sirena_crew"* = 1
- **Add Event Chain Counter:**
  - Event Chain: Picard 1 Chain
  - Counter: Crew Recruited
  - `amount = 1`

## Options (1)

1. Good Luck.

## Option 1 of 1: Good Luck.

Button text key: `STH_synthetics.20.a`

### Effects

- Huge Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_synthetics.22](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) after 3 days (random delay up to 1 days)

### Triggers events

- [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) (`STH_synthetics.22`)

## Triggers (1)

Events this event fires:

- [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) (`STH_synthetics.22`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`) <- **this event**
- depth 1: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.22.md) (`STH_synthetics.22`)
- depth 2: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.23.md) (`STH_synthetics.23`)
- depth 2: [Sirena under attack](https://www.stnewhorizons.org/ai/events/STH_synthetics.24.md) (`STH_synthetics.24`)
- depth 2: [\[admonition_scientist_exile_2.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_synthetics.21.md) (`STH_synthetics.21`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `picard_1_chain`

- **Title:** none in the data
- **Counters:** `crew_recruited` (goal 5)
- **Picture:** `sth_GFX_evt_LaSirena`
- **Source file:** `STH_picard_1_event_chains.txt`
- **Other events referring to it (8):** [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`), [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`), [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`), [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`), [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`), [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`), [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`), [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

## Flags set by this event

`la_sirena_crew_scientist_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
