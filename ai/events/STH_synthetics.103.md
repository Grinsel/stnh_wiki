# The End is the Beginning

- **Type:** Event
- **ID:** `STH_synthetics.103`
- **Listed in:** [Events > STH_synthetics](https://www.stnewhorizons.org/ai/events/groups/sth-synthetics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.103](https://www.stnewhorizons.org/events.html?namespace=STH_synthetics&selectedEvent=STH_synthetics.103)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_synthetics` (faction: generic, category: misc, 79 events)
- **Title:** The End is the Beginning (text key `STH_synthetics.103.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_coppeliusPlanet3` ([image](https://www.stnewhorizons.org/pictures/coppeliusPlanet3.webp))
- **Source file:** `STH_synthetic_revolution_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

With the ancient machines defeated and the galaxy free from the annihilation that was planned, the \[Root.GetName\] can breathe a sigh of relief. The battle was hard fought and cost lives, but the invasion force has been stopped and the \[Root.GetName\] lives to see another day. We can only hope that the defeated machines were not able to alert any more of their species and the galaxy can remain safe, for now...

**Condition** (this text is used if):

- Global flag *"fallen_empire_synth_invasion_1_ended"* is set

## Description variant 2 of 2

The situation within the Ghulion has been resolved peacefully & what could have devolved into a full scale war has been avoided. The Androids stand as an independent nation free of oppression and able to make their own decisions about their place in the world.

**Condition** (this text is used if):

- **Not:** Global flag *"fallen_empire_synth_invasion_1_ended"* is set

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Gain Influence +1000, Unity +200
- Trigger event [STH_synthetics.102](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) after 30 days
- End event chain: *"picard_1_chain"*
- **Every Playable Country:**
  - **Where:**
    - Has communications with Target "synthetic revolution country"
    - **Not:** Is the same as Target "synthetic revolution country"
  - Trigger event [STH_synthetics.104](https://www.stnewhorizons.org/ai/events/STH_synthetics.104.md)
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **40:**
      - Trigger event [STH_synthetics.200](https://www.stnewhorizons.org/ai/events/STH_synthetics.200.md) after 360 days (random delay up to 100 days)
    - **60:**
- **Every Controlled Fleet:**
  - **Where:**
    - Fleet flag *"freecloudBattle_fenris"* is set
  - Delete Fleet: THIS

### Triggers events

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) (`STH_synthetics.102`)
- [Machine Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_synthetics.104.md) (`STH_synthetics.104`)
- [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.200.md) (`STH_synthetics.200`)

## Triggered By (2)

Events that fire this event:

- [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`) - via option 1 "Recommend the Council stays as is.", option 2 "Suggest the expansion of the Council.", option 3 "Suggest the expansion of the Council.", option 4 "Offer a place in the Federation."
- [`STH_synthetics.204`](https://www.stnewhorizons.org/ai/events/STH_synthetics.204.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.102.md) (`STH_synthetics.102`) - from option 1
- [Machine Invasion Defeated](https://www.stnewhorizons.org/ai/events/STH_synthetics.104.md) (`STH_synthetics.104`) - from option 1
- [Machine Invasions Begins](https://www.stnewhorizons.org/ai/events/STH_synthetics.200.md) (`STH_synthetics.200`) - from option 1

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Rejects the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.119.md) (`theFederation.119`)
- depth 2: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.1170.md) (`theFederation.1170`)
- depth 3: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.1171.md) (`theFederation.1171`)
- depth 4: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_observation.600.md) (`STH_observation.600`)
- depth 5: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1010.md) (`theFederation.1010`)
- depth 6: [The revolution ends](https://www.stnewhorizons.org/ai/events/STH_synthetics.55.md) (`STH_synthetics.55`)
- depth 7: [The End is the Beginning](https://www.stnewhorizons.org/ai/events/STH_synthetics.103.md) (`STH_synthetics.103`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `picard_1_chain`

- **Title:** none in the data
- **Counters:** `crew_recruited` (goal 5)
- **Picture:** `sth_GFX_evt_LaSirena`
- **Source file:** `STH_picard_1_event_chains.txt`
- **Other events referring to it (8):** [A mysterious contact](https://www.stnewhorizons.org/ai/events/STH_synthetics.3.md) (`STH_synthetics.3`), [Dahj Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.6.md) (`STH_synthetics.6`), [\[admonition_scientist_exile_2.GetName\] recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.20.md) (`STH_synthetics.20`), [La Sirena victorious](https://www.stnewhorizons.org/ai/events/STH_synthetics.25.md) (`STH_synthetics.25`), [Soji Asha Recruited](https://www.stnewhorizons.org/ai/events/STH_synthetics.32.md) (`STH_synthetics.32`), [Broken Pieces](https://www.stnewhorizons.org/ai/events/STH_synthetics.35.md) (`STH_synthetics.35`), [Zhat Vash: Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.41.md) (`STH_synthetics.41`), [Day of Annihilation](https://www.stnewhorizons.org/ai/events/STH_synthetics.56.md) (`STH_synthetics.56`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
