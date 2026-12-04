# sth_voth_distant_origin.201

- **Type:** Event
- **ID:** `sth_voth_distant_origin.201`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.201](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.201)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_voth_distant_origin_events.txt`

## Trigger Conditions

The event can only fire if:

- Voth Distant Origin Can Choose Path: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "VOTH DISTANT ORIGIN: Ministry verdict poll passed"*
- Trigger event [sth_voth_distant_origin.200](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.200.md) after 30 days

## Triggers (1)

Events this event fires:

- [The Verdict of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.200.md) (`sth_voth_distant_origin.200`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`sth_voth_distant_origin.201`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.201.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_voth_distant_origin.201`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.201.md) <- **this event**
- depth 1: [The Verdict of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.200.md) (`sth_voth_distant_origin.200`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
