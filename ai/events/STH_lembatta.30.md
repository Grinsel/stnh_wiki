# Ghosts in the Red Lane

- **Type:** Event
- **ID:** `STH_lembatta.30`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.30](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.30)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** Ghosts in the Red Lane (text key `STH_lembatta.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The wreck survey has given our navigators enough data to open a second path deeper into Lembatta. One repeated reference stands out in the recovered logs: a fallback shelter on the Sable Moon, where part of the earlier expedition may have regrouped. That site is now within reach.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"lembatta_site_wreck_field_complete"* is set

## Description variant 2 of 2

Our ships have mapped a deeper route through the red lanes, but the broken telemetry from the wreck field still leaves too many gaps. Until the Talaris Wreck Field is properly surveyed, we cannot safely commit the expedition farther inward.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Country flag *"lembatta_site_wreck_field_complete"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lembatta_stage_4_reached"*
  - **If the following is true:**
    - Country flag *"lembatta_site_wreck_field_complete"* is set
  - **Then do:**
    - Trigger event [STH_lembatta.120](https://www.stnewhorizons.org/ai/events/STH_lembatta.120.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggers (1)

Events this event fires:

- [`STH_lembatta.120`](https://www.stnewhorizons.org/ai/events/STH_lembatta.120.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Fragments of the Lost](https://www.stnewhorizons.org/ai/events/STH_lembatta.102.md) (`STH_lembatta.102`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Fragments of the Lost](https://www.stnewhorizons.org/ai/events/STH_lembatta.102.md) (`STH_lembatta.102`)
- depth 1: [`STH_lembatta.120`](https://www.stnewhorizons.org/ai/events/STH_lembatta.120.md)
- depth 2: [Ghosts in the Red Lane](https://www.stnewhorizons.org/ai/events/STH_lembatta.30.md) (`STH_lembatta.30`) <- **this event**

## Flags set by this event

`lembatta_stage_4_reached`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
