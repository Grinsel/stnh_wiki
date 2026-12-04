# Inner Light

- **Type:** Event
- **ID:** `STH_innerLight_event.8`
- **Listed in:** [Events > STH_innerLight_event](https://www.stnewhorizons.org/ai/events/groups/sth-innerlight-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.8](https://www.stnewhorizons.org/events.html?namespace=STH_innerLight_event&selectedEvent=STH_innerLight_event.8)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_innerLight_event` (faction: generic, category: anomaly, 17 events)
- **Title:** Inner Light (text key `STH_innerLight_event.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_innerLight2` ([image](https://www.stnewhorizons.org/pictures/innerLight2.webp))
- **Source file:** `STH_anomaly_innerLight.txt`

## Description

After several more minutes, the probe finally turns off its nucleonic beam. \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] slowly comes to, surrounded by medical staff.

The \[Root.Owner.GetCaptainTitle\] looks around as if seeing the bridge for the first time, reciting the names of crew members as if they were distant memories.

The crew explain to \[Root.Leader.GetHerHim\] what happened, and \[Root.Leader.GetSheHe\] is stunned that \[Root.Leader.GetSheHe\] was asleep for less than half an hour.

\[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] explains that \[Root.Leader.GetSheHe\] has experienced an entire lifetime of memories, living in a what appears to have been simulation of life on a long dead planet.

The \[Root.Owner.GetCaptainTitle\] orders the probe to be locked on with the \[Root.Owner.GetTractorBeam\] and brought into the cargo bay for further study.

An examination of the probe finds an age old flute, which seems to have special meaning to \[Root.GetLeaderName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove ship flag *"innerLightFiredProbe"*
- Remove ship flag *"innerLightRaisedShields"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_innerLight_event.8.a`

### Effects

- **The leader:**
  - Gain trait: **Second Life**
  - +1500 Add Experience
- **The owner:**
  - Add Relic: Ressikian Flute

## Triggered By (1)

Events that fire this event:

- [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`) - via option 1 "Continue to monitor the \[Root.Owner.GetCaptainTitle\]."

## Event Chain

Part of a chain of 16 events linked by triggering. Chain start: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.1.md) (`STH_innerLight_event.1`)
- depth 1: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.10.md) (`STH_innerLight_event.10`)
- depth 2: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.7.md) (`STH_innerLight_event.7`)
- depth 3: [Inner Light](https://www.stnewhorizons.org/ai/events/STH_innerLight_event.8.md) (`STH_innerLight_event.8`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
