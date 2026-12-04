# sth_voth_distant_origin.319

- **Type:** Event
- **ID:** `sth_voth_distant_origin.319`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.319](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.319)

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

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_remembrance"* is set
- Country flag *"sth_voth_remembrance_arc_started"* is set
- **Not:** Country flag *"sth_voth_requested_distant_origin_accord"* is set
- **Not:** Country flag *"sth_voth_observes_earth_from_distance"* is set
- **Not:** Country flag *"sth_voth_remembrance_isolationist"* is set
- **Not:** Country flag *"sth_voth_distant_origin_accord_approved"* is set
- **Not:** Country flag *"sth_voth_limited_earth_access"* is set
- **Not:** Country flag *"sth_voth_distant_origin_accord_refused"* is set
- **Not:** Country flag *"sth_voth_earth_controls_narrative"* is set
- **Not:** Country flag *"sth_voth_children_of_the_distant_origin"* is set
- **Not:** Country flag *"sth_voth_measured_distant_origin_exchange"* is set
- **Not:** Country flag *"sth_voth_earth_refused_remembrance"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Find Voth Distant Origin Earth Effect: **yes**
- **If the following is true:**
  - Voth Distant Origin Voth Owns Earth: OR Voth Distant Origin Voth Controls Earth:
- **Then do:**
  - Resolve Voth Already Holds Cradle Effect: **yes**
- **Otherwise, if:**
  - Country flag *"sth_voth_distant_origin_identified_earth"* is set
  - Target "sth voth distant origin earth owner" exists
- **Then do:**
  - Trigger event [sth_voth_distant_origin.320](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.320.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`) - via option 1 "Make it a scientific institute.", option 2 "Make it a civil archive.", option 3 "Make it a logistical ministry."

## Triggers (1)

Events this event fires:

- [Envoys to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.320.md) (`sth_voth_distant_origin.320`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`)
- depth 1: [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`)
- depth 2: [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md) <- **this event**
- depth 3: [Envoys to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.320.md) (`sth_voth_distant_origin.320`)
- depth 4: [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`)
- depth 5: [Children of the Distant Origin](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.330.md) (`sth_voth_distant_origin.330`)
- depth 5: [A Measured Exchange](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) (`sth_voth_distant_origin.331`)
- depth 5: [sth_voth_distant_origin.332.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.332.md) (`sth_voth_distant_origin.332`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
