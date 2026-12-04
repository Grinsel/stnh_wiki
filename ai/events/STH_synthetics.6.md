# Dahj Asha Recruited

- **Type:** Event
- **ID:** `STH_synthetics.6`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.6](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** Dahj Asha Recruited (text key `STH_synthetics.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_sirenaCrew` ([image](https://www.stnewhorizons.org/pictures/sirenaCrew.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

With \[romulan_nova_rescue_leader.GetName\] at the Starport this left Dahj vulnerable to attack and the forces that wanted her dead attempted to do so. However the young woman was able to react with lightning reflexes and skill that was beyond humanly possible and dispatched the attackers following a lengthy chase. Dahj was also able to obtain the location of \[admonition_scientist_exile_2.GetName\].

## Description variant 2 of 2

Travelling together for safety proved to be a wise move, once the location of \[admonition_scientist_exile_2.GetName\] was obtained from the archives, the attackers struck and launched an ambush against the Captain and their young companion. However strength in number prevailed and the pair were able to escape together and head to the starport.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"la_sirena_crew_ashaDahj_alive"*

## Options (1)

1. Welcome to the team Doctor Asha.

## Option 1 of 1: Welcome to the team Doctor Asha.

Button text key: `STH_synthetics.6.a`

### Effects

- Medium Fixed Influence Reward: **yes**
- Trigger event [STH_synthetics.8](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) after 2 days
- Set variable *"la_sirena_crew"* = 1
- **Add Event Chain Counter:**
  - Event Chain: Picard 1 Chain
  - Counter: Crew Recruited
  - `amount = 1`

### Triggers events

- [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`)

## Triggered By (1)

Events that fire this event:

- [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`) - via option 1 "Travel to the National Archives.", option 2 "Travel to the Starport."

## Triggers (1)

Events this event fires:

- [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Remembrance](https://www.stnewhorizons.org/ai/events/STH_synthetics.5.md) (`STH_synthetics.5`)
- depth 1: [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`) <- **this event**
- depth 1: [Dahj Asha Dies!](https://www.stnewhorizons.org/ai/events/STH_synthetics.7.md) (`STH_synthetics.7`)
- depth 2: [The La Sirena](https://www.stnewhorizons.org/ai/events/STH_synthetics.8.md) (`STH_synthetics.8`)
- depth 3: [`STH_synthetics.9`](https://www.stnewhorizons.org/ai/events/STH_synthetics.9.md)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.10.md) (`STH_synthetics.10`)
- depth 4: [Stardust City Rag](https://www.stnewhorizons.org/ai/events/STH_synthetics.11.md) (`STH_synthetics.11`)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `picard_1_chain`

- **Title:** none in the data
- **Counters:** `crew_recruited` (goal 5)
- **Picture:** `sth_GFX_evt_LaSirena`
- **Source file:** `STH_picard_1_event_chains.txt`
- **Other events referring to it (8):** [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`), [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`), [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`), [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`), [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`), [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`), [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`), [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`)

## Flags set by this event

`la_sirena_crew_ashaDahj_alive`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
