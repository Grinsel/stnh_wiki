# A Mask Beneath the Radiation

- **Type:** Event
- **ID:** `STH_lembatta.40`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.40](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.40)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** A Mask Beneath the Radiation (text key `STH_lembatta.40.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Sable Moon records confirm that the lost expedition discovered an artificial network hidden inside the cluster. Our sensors have now isolated one of its surviving nodes: the Veil Relay. If we can reach it, we may finally learn why so much of Lembatta has been concealed.

**Condition** (this text is used if):

- **The owner:**
  - Country flag *"lembatta_site_sable_moon_complete"* is set

## Description variant 2 of 2

The inner cluster is beginning to resolve into distinct patterns, but our analysts remain convinced that some external hand is distorting the survey picture. We need the full record from the Sable Moon before we can commit ships toward the suspected relay source.

**Condition** (this text is used if):

- **The owner:**
  - **Not:** Country flag *"lembatta_site_sable_moon_complete"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"lembatta_stage_6_reached"*
  - **If the following is true:**
    - Country flag *"lembatta_site_sable_moon_complete"* is set
  - **Then do:**
    - Trigger event [STH_lembatta.130](https://www.stnewhorizons.org/ai/events/STH_lembatta.130.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggers (1)

Events this event fires:

- [`STH_lembatta.130`](https://www.stnewhorizons.org/ai/events/STH_lembatta.130.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Sable Moon Archive](https://www.stnewhorizons.org/ai/events/STH_lembatta.103.md) (`STH_lembatta.103`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Sable Moon Archive](https://www.stnewhorizons.org/ai/events/STH_lembatta.103.md) (`STH_lembatta.103`)
- depth 1: [`STH_lembatta.130`](https://www.stnewhorizons.org/ai/events/STH_lembatta.130.md)
- depth 2: [A Mask Beneath the Radiation](https://www.stnewhorizons.org/ai/events/STH_lembatta.40.md) (`STH_lembatta.40`) <- **this event**

## Flags set by this event

`lembatta_stage_6_reached`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
