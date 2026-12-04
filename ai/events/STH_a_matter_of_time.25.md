# A Matter of Time

- **Type:** Event
- **ID:** `STH_a_matter_of_time.25`
- **Listed in:** [Events > STH_a_matter_of_time](https://www.stnewhorizons.org/ai/events/groups/sth-a-matter-of-time.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.25](https://www.stnewhorizons.org/events.html?namespace=STH_a_matter_of_time&selectedEvent=STH_a_matter_of_time.25)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_a_matter_of_time` (faction: generic, category: anomaly, 20 events)
- **Title:** A Matter of Time (text key `STH_a_matter_of_time.25.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_aMatterOfTime1` ([image](https://www.stnewhorizons.org/pictures/aMatterOfTime1.webp))
- **Source file:** `STH_anomaly_a_matter_of_time.txt`

## Description

\[FromFrom.GetName\]'s time on the \[Root.GetFleetName\] is difficult for many of the crew. A constant stream of questionnaires and \[FromFrom.GetHerHis\] not so subtle condescension do little to ingratiate.

After a while though, \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] strikes up a conversation with the time traveller and the two discuss \[Root.Owner.GetName\] history up to the current year.

Eventually the historian declares \[FromFrom.GetHerHis\] research completed, and prepares to depart the \[Root.GetFleetName\].

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_a_matter_of_time.25.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_a_matter_of_time.26](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.26.md)
    - **15:**
      - Trigger event [STH_a_matter_of_time.27](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.27.md)

### Triggers events

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.26.md) (`STH_a_matter_of_time.26`)
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.27.md) (`STH_a_matter_of_time.27`)

## Triggered By (1)

Events that fire this event:

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md) (`STH_a_matter_of_time.10`) - via option 1 "Assist the historian."

## Triggers (2)

Events this event fires:

- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.26.md) (`STH_a_matter_of_time.26`) - from option 1
- [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.27.md) (`STH_a_matter_of_time.27`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.1.md) (`STH_a_matter_of_time.1`)
- depth 1: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.10.md) (`STH_a_matter_of_time.10`)
- depth 2: [A Matter of Time](https://www.stnewhorizons.org/ai/events/STH_a_matter_of_time.25.md) (`STH_a_matter_of_time.25`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
