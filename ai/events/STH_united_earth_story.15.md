# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.15`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.15](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.15)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.15.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseEnterprise1` ([image](https://www.stnewhorizons.org/pictures/expanseEnterprise1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Captain \[xindi_probe_leader.GetName\] has been selected to lead the mission into the Delphic Expanse to gather intelligence on the Xindi.

Starfleet has decided to utilise its most advanced starship, the Enterprise for \[xindi_probe_leader.GetName\] to command for the duration of the expedition, where contact with \[Root.Owner.Capital.GetName\] is expected to be limited.

A contingent of soldiers from the Military Assault Command Operations (M.A.C.O) have also been assigned to serve under \[xindi_probe_leader.GetHerHim\].

Flagships will be unavailable for construction while \[xindi_probe_leader.GetName\] is exploring the Delphic Expanse.

## Description variant 2 of 3

Captain \[xindi_probe_leader.GetName\] has been selected to lead the mission into the Delphic Expanse to gather intelligence on the Xindi.

Following the loss of the original NX class Enterprise Starfleet has gone to great lengths to accelerate the construction of a replacement from unused space frames in storage. The new Enterprise has been given to \[xindi_probe_leader.GetName\] to command for the duration of the expedition, where contact with \[Root.Owner.Capital.GetName\] is expected to be limited.

With a new Warp V engine, advanced defensive systems and a contingent of soldiers from the Military Assault Command Operations (M.A.C.O), the Enterprise is the \[Root.Owner.GetName\]'s best hope for survival.

Flagships will be unavailable for construction while \[xindi_probe_leader.GetName\] is exploring the Delphic Expanse.

## Description variant 3 of 3

Captain \[xindi_probe_leader.GetName\] has been selected to lead the mission into the Delphic Expanse to gather intelligence on the Xindi.

Starfleet has gone to great lengths to accelerate the construction of its most advanced starship, the Enterprise for \[xindi_probe_leader.GetName\] to command for the duration of the expedition, where contact with \[Root.Owner.Capital.GetName\] is expected to be limited.

With a new Warp V engine, advanced defensive systems and a contingent of soldiers from the Military Assault Command Operations (M.A.C.O), the Enterprise is the \[Root.Owner.GetName\]'s best hope for survival.

Flagships will be unavailable for construction while \[xindi_probe_leader.GetName\] is exploring the Delphic Expanse.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"xindi_expanse_fleet"*
- **If the following is true:**
  - **The owner:**
    - Country flag *"builtNX"* is set
  - **Not:** Fleet flag *"nx_01"* is set
- **Then do:**
  - **The owner:**
    - Set variable *"heroEnterpriseNXCount"* = 1
- **The leader:**
  - Set leader flag *"xindi_probe_leader"*
  - Remember this globally as target *"xindi_probe_leader"*
  - Exile leader as: xindi_probe_leader
- **If the following is true:**
  - Fleet flag *"flag_ship"* is set
- **Then do:**
  - **The owner:**
    - Set country flag *"nx01_expanse"*
- **The owner:**
  - Trigger event [STH_united_earth_story.16](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) after 90 days (random delay up to 10 days)

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `STH_united_earth_story.15.a`

### Effects

- Set fleet flag *"xindi_expanse_fleet"*
- Set Event Locked: **yes**

### Flags set

`xindi_expanse_fleet`

## Triggered By (1)

Events that fire this event:

- [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`) - via option 1 "Acknowledged."

## Triggers (1)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`) <- **this event**

## Flags set by this event

`nx01_expanse`, `xindi_expanse_fleet`, `xindi_probe_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
