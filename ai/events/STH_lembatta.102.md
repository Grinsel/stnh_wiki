# Fragments of the Lost

- **Type:** Event
- **ID:** `STH_lembatta.102`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.102](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.102)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** Fragments of the Lost (text key `STH_lembatta.102.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `from`
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description

The broken hulks at \[From.GetName\] are not the wreckage of a single disaster but the remains of a convoy that unraveled in stages. Cargo frames were deliberately cut loose. Support craft were stripped for reactor parts. Emergency buoys were deployed by hand, not automatically.

The logs suggest the earlier expedition did not die at once. They split up, improvised, and tried to survive long enough to reach a fallback site on a dark moon deeper inside the cluster.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lembatta_site_wreck_field_complete"*
  - **If the following is true:**
    - Country flag *"lembatta_stage_4_reached"* is set
  - **Then do:**
    - Trigger event [STH_lembatta.120](https://www.stnewhorizons.org/ai/events/STH_lembatta.120.md)

## Options (2)

1. Reconstruct the convoy's engineering logs.
2. Recover intact fabrication stock.

## Option 1 of 2: Reconstruct the convoy's engineering logs.

Button text key: `STH_lembatta.102.a`

### Effects

- **Small Scaling Research Reward:**
  - Research Type: Engineering Research

## Option 2 of 2: Recover intact fabrication stock.

Button text key: `STH_lembatta.102.b`

### Effects

- Small Scaling Alloys Reward: **yes**

## Triggers (1)

Events this event fires:

- [`STH_lembatta.120`](https://www.stnewhorizons.org/ai/events/STH_lembatta.120.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Fragments of the Lost](https://www.stnewhorizons.org/ai/events/STH_lembatta.102.md) (`STH_lembatta.102`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fragments of the Lost](https://www.stnewhorizons.org/ai/events/STH_lembatta.102.md) (`STH_lembatta.102`) <- **this event**
- depth 1: [`STH_lembatta.120`](https://www.stnewhorizons.org/ai/events/STH_lembatta.120.md)
- depth 2: [Ghosts in the Red Lane](https://www.stnewhorizons.org/ai/events/STH_lembatta.30.md) (`STH_lembatta.30`)

## Flags set by this event

`lembatta_site_wreck_field_complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
