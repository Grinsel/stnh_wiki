# A Matter of Time

- **Type:** Event
- **ID:** `STH_a_matter_of_time.20`
- **Listed in:** [Events > STH_a_matter_of_time](https://www.stnewhorizons.org/ai/events/groups/sth-a-matter-of-time.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.20](https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.20)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_a_matter_of_time` (faction: generic, category: anomaly, 20 events)
- **Title:** A Matter of Time (text key `STH_a_matter_of_time.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_aMatterOfTime1` ([image](https://www.stnewhorizons.org/pictures/aMatterOfTime1.webp))
- **Source file:** `STH_anomaly_a_matter_of_time.txt`

## Description

\[FromFrom.GetName\]'s time on the \[Root.GetFleetName\] is difficult for many of the crew. A constant stream of questionnaires and \[FromFrom.GetHerHis\] not so subtle condescension do little to ingratiate.

After a while though, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] strikes up a conversation with the time traveller and the two discuss \[Root.Owner.GetName\] history up to the current year. \[FromFrom.GetName\] appears horrified however, after accidentally referencing a series of events that have yet to have occured, four years hence.

Pleading to be allowed to preserve the timeline, \[FromFrom.GetSheHe\] begs the \[Root.Owner.GetCaptainTitle\] to allow \[FromFrom.GetHerHim\] to perform a memory wipe of their conversation.

## Options (2)

1. Allow the memory wipe.
2. Refuse the procedure.

## Option 1 of 2: Allow the memory wipe.

Button text key: `STH_a_matter_of_time.20.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_a_matter_of_time.21](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.21.md)

### Triggers events

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.21.md) (`STH_a_matter_of_time.21`)

## Option 2 of 2: Refuse the procedure.

Button text key: `STH_a_matter_of_time.20.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_a_matter_of_time.22](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.22.md)

### Triggers events

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.22.md) (`STH_a_matter_of_time.22`)

## Triggered By (1)

Events that fire this event:

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md) (`STH_a_matter_of_time.10`) - via option 1 "Assist the historian."

## Triggers (2)

Events this event fires:

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.21.md) (`STH_a_matter_of_time.21`) - from option 1
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.22.md) (`STH_a_matter_of_time.22`) - from option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`)
- depth 1: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md) (`STH_a_matter_of_time.10`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.20.md) (`STH_a_matter_of_time.20`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
