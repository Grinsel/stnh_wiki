# sth_pulse.5

- **Type:** Event
- **ID:** `sth_pulse.5`
- **Listed in:** [Events > sth_pulse](groups/sth-pulse.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.5](https://www.stnewhorizons.org/events.html?namespace=sth_pulse&selectedEvent=sth_pulse.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_pulse` (faction: generic, category: misc, 37 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_pulse_events.txt`

## Trigger Conditions

The event can only fire if:

- Is an Earth story empire OR Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"starfleet_tmp"* is set
  - Has researched **Constitution & Federation Class Heavy Cruisers**
  - **Not:** Country flag *"new_era_in_progress"* is set
- **Then do:**
  - Trigger event [sthera.3](sthera.3.md) after 360 days (random delay up to 30 days)
- **If the following is true:**
  - Country flag *"starfleet_tos"* is set
  - Has researched **The Grand Experiment**
  - **Not:** Country flag *"new_era_in_progress"* is set
- **Then do:**
  - Trigger event [sthera.2](sthera.2.md) after 360 days (random delay up to 30 days)
  - Set country flag *"new_era_in_progress"* (3000 days)
- **If the following is true:**
  - Country flag *"starfleet_ent"* is set
  - Has researched **The Galaxy Project**
  - **Not:** Country flag *"new_era_in_progress"* is set
- **Then do:**
  - Trigger event [sthera.1](sthera.1.md) after 360 days (random delay up to 30 days)
  - Set country flag *"new_era_in_progress"* (3000 days)
- **If the following is true:**
  - Country flag *"generic_tmp"* is set
  - Has researched **Advanced Starbase Construction Methods**
  - **Not:** Country flag *"new_era_in_progress"* is set
- **Then do:**
  - Trigger event [sthera.15](sthera.15.md) after 360 days (random delay up to 30 days)
- **If the following is true:**
  - Country flag *"generic_tos"* is set
  - Has researched **Planetary Scale Construction**
  - **Not:** Country flag *"new_era_in_progress"* is set
- **Then do:**
  - Trigger event [sthera.14](sthera.14.md) after 360 days (random delay up to 30 days)
  - Set country flag *"new_era_in_progress"* (3000 days)
- **If the following is true:**
  - Country flag *"generic_ent"* is set
  - Has researched **Large Scale Space Manufacturing**
  - Has researched **Cruiser Blueprints**
  - **Not:** Country flag *"new_era_in_progress"* is set
- **Then do:**
  - Trigger event [sthera.13](sthera.13.md) after 360 days (random delay up to 30 days)
  - Set country flag *"new_era_in_progress"* (3000 days)
- **If the following is true:**
  - Country flag *"borg_tmp"* is set
  - Has researched **Advanced Starbase Construction Methods**
  - **Not:** Country flag *"new_era_in_progress"* is set
- **Then do:**
  - Trigger event [sthera.19](sthera.19.md) after 360 days (random delay up to 30 days)
- **If the following is true:**
  - Country flag *"borg_tos"* is set
  - Has researched **Planetary Scale Construction**
  - **Not:** Country flag *"new_era_in_progress"* is set
- **Then do:**
  - Trigger event [sthera.18](sthera.18.md) after 360 days (random delay up to 30 days)
  - Set country flag *"new_era_in_progress"* (3000 days)
- **If the following is true:**
  - Country flag *"borg_ent"* is set
  - Has researched **Large Scale Space Manufacturing**
  - **Not:** Country flag *"new_era_in_progress"* is set
- **Then do:**
  - Trigger event [sthera.17](sthera.17.md) after 360 days (random delay up to 30 days)
  - Set country flag *"new_era_in_progress"* (3000 days)

## Triggers (9)

Events this event fires:

- [A Bold New Era](sthera.1.md) (`sthera.1`) - from the event's own effects (not a specific option)
- [A Bold New Era](sthera.2.md) (`sthera.2`) - from the event's own effects (not a specific option)
- [A Bold New Era](sthera.3.md) (`sthera.3`) - from the event's own effects (not a specific option)
- [A New Era](sthera.13.md) (`sthera.13`) - from the event's own effects (not a specific option)
- [A New Era](sthera.14.md) (`sthera.14`) - from the event's own effects (not a specific option)
- [A New Era](sthera.15.md) (`sthera.15`) - from the event's own effects (not a specific option)
- [The Geometry of Change](sthera.17.md) (`sthera.17`) - from the event's own effects (not a specific option)
- [The Geometry of Change](sthera.18.md) (`sthera.18`) - from the event's own effects (not a specific option)
- [The Geometry of Change](sthera.19.md) (`sthera.19`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_pulse.5`](sth_pulse.5.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.5`](sth_pulse.5.md) <- **this event**
- depth 1: [A Bold New Era](sthera.1.md) (`sthera.1`)
- depth 1: [A New Era](sthera.13.md) (`sthera.13`)
- depth 1: [A New Era](sthera.14.md) (`sthera.14`)
- depth 1: [A New Era](sthera.15.md) (`sthera.15`)
- depth 1: [The Geometry of Change](sthera.17.md) (`sthera.17`)
- depth 1: [The Geometry of Change](sthera.18.md) (`sthera.18`)
- depth 1: [The Geometry of Change](sthera.19.md) (`sthera.19`)
- depth 1: [A Bold New Era](sthera.2.md) (`sthera.2`)
- depth 1: [A Bold New Era](sthera.3.md) (`sthera.3`)

## Flags set by this event

`new_era_in_progress`

---

[Events index](index.md) | [All areas](../index.md)
