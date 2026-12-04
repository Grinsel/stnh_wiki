# A Matter of Time

- **Type:** Event
- **ID:** `STH_a_matter_of_time.32`
- **Listed in:** [Events > STH_a_matter_of_time](https://www.stnewhorizons.org/ai/events/groups/sth-a-matter-of-time.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.32](https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.32)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_a_matter_of_time` (faction: generic, category: anomaly, 20 events)
- **Title:** A Matter of Time (text key `STH_a_matter_of_time.32.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_aMatterOfTime1` ([image](https://www.stnewhorizons.org/pictures/aMatterOfTime1.webp))
- **Source file:** `STH_anomaly_a_matter_of_time.txt`

## Description

Panicking, \[FromFrom.GetName\] activates an emergency transport to \[FromFrom.GetHerHis\] shuttle. Unable to prevent the beam out, the \[Root.Owner.GetCaptainTitle\] orders a \[Root.Owner.GetTractorBeam\] placed on the shuttle. Moments later however, an explosion rocks the bridge as a primary EPS relay is compromised.

The shuttle disappears in a burst of chroniton particles.

## Options (1)

1. The Professor was a thief and a saboteur...

## Option 1 of 1: The Professor was a thief and a saboteur...

Button text key: `STH_a_matter_of_time.32.a`

### Effects

- **If the following is true:**
  - Has Hp Percentage: more than 0.25
- **Then do:**
  - +0.25 Reduce Hp Percent
- **Otherwise, if:**
  - Has Hp Percentage: more than 0.1
- **Then do:**
  - +0.1 Reduce Hp Percent

## Triggered By (1)

Events that fire this event:

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.30.md) (`STH_a_matter_of_time.30`) - via option 1 "Confront the Professor.", option 2 "Enquire politely."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`)
- depth 1: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md) (`STH_a_matter_of_time.10`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.30.md) (`STH_a_matter_of_time.30`)
- depth 3: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.32.md) (`STH_a_matter_of_time.32`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
