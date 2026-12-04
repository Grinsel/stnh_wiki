# The Beacon Speaks

- **Type:** Event
- **ID:** `STH_lembatta.101`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.101](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.101)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Beacon Speaks (text key `STH_lembatta.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The structure at \[From.GetName\] proves to be a heavily damaged transponder buoy, its casing scorched by decades of radiation exposure. Beneath the noise, however, enough of the memory lattice survives to recover the last authenticated identifier: the Acheron Survey.

The buoy's final packets speak of worsening navigational lensing and of strange subspace reflections that made entire sectors of the cluster seem to vanish. More importantly, they contain a partial vector toward a deeper salvage field - perhaps where the expedition first came apart.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lembatta_site_outer_buoy_complete"*
  - Trigger event [STH_lembatta.161](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) after 1 days
  - **If the following is true:**
    - Country flag *"lembatta_stage_2_reached"* is set
  - **Then do:**
    - Trigger event [STH_lembatta.110](https://www.stnewhorizons.org/ai/events/STH_lembatta.110.md)

## Options (2)

1. Analyze the transponder lattice.
2. Preserve the beacon as a memorial.

## Option 1 of 2: Analyze the transponder lattice.

Button text key: `STH_lembatta.101.a`

### Effects

- **Small Scaling Research Reward:**
  - Research Type: Physics Research

## Option 2 of 2: Preserve the beacon as a memorial.

Button text key: `STH_lembatta.101.b`

### Effects

- Small Scaling Unity Reward: **yes**

## Triggers (2)

Events this event fires:

- [`STH_lembatta.110`](https://www.stnewhorizons.org/ai/events/STH_lembatta.110.md) - from the event's own effects (not a specific option)
- [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Beacon Speaks](https://www.stnewhorizons.org/ai/events/STH_lembatta.101.md) (`STH_lembatta.101`) <- **this event**
- depth 1: [`STH_lembatta.110`](https://www.stnewhorizons.org/ai/events/STH_lembatta.110.md)
- depth 1: [Opportunity: Acheron Relay Observatory](https://www.stnewhorizons.org/ai/events/STH_lembatta.161.md) (`STH_lembatta.161`)
- depth 2: [New Flight Corridor](https://www.stnewhorizons.org/ai/events/STH_lembatta.20.md) (`STH_lembatta.20`)
- depth 2: [Lembatta Expedition Log](https://www.stnewhorizons.org/ai/events/STH_lembatta.160.md) (`STH_lembatta.160`)
- depth 3: [Opportunity: Stabilize the Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.162.md) (`STH_lembatta.162`)
- depth 3: [Opportunity: Establish a Havenfall Monitor](https://www.stnewhorizons.org/ai/events/STH_lembatta.163.md) (`STH_lembatta.163`)
- depth 4: [The Veil Relay](https://www.stnewhorizons.org/ai/events/STH_lembatta.104.md) (`STH_lembatta.104`)
- depth 4: [Havenfall](https://www.stnewhorizons.org/ai/events/STH_lembatta.105.md) (`STH_lembatta.105`)
- depth 5: [`STH_lembatta.140`](https://www.stnewhorizons.org/ai/events/STH_lembatta.140.md)
- depth 5: [`STH_lembatta.150`](https://www.stnewhorizons.org/ai/events/STH_lembatta.150.md)
- depth 5: [The Onferin Revelation](https://www.stnewhorizons.org/ai/events/STH_lembatta.107.md) (`STH_lembatta.107`)
- depth 6: [The Quarantine Horizon](https://www.stnewhorizons.org/ai/events/STH_lembatta.50.md) (`STH_lembatta.50`)
- depth 6: [The Heart of the Veil](https://www.stnewhorizons.org/ai/events/STH_lembatta.60.md) (`STH_lembatta.60`)

## Flags set by this event

`lembatta_site_outer_buoy_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
