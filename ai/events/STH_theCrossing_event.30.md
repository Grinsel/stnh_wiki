# The Crossing

- **Type:** Event
- **ID:** `STH_theCrossing_event.30`
- **Listed in:** [Events > STH_theCrossing_event](https://www.stnewhorizons.org/ai/events/groups/sth-thecrossing-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.30](https://www.stnewhorizons.org/events.html?namespace=STH_theCrossing_event&selectedEvent=STH_theCrossing_event.30)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_theCrossing_event` (faction: generic, category: anomaly, 18 events)
- **Title:** The Crossing (text key `STH_theCrossing_event.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_theCrossing4` ([image](https://www.stnewhorizons.org/pictures/theCrossing4.webp))
- **Source file:** `STH_anomaly_theCrossing.txt`

## Description

As \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\] leads an away team into the vessel interior, the helium atmosphere is replaced with a mixture more accommodating to \[Root.Owner.GetSpeciesName\] life.

A number of bright blue wisps of light fill the chamber, floating around the away team. One passes through \[Root.Owner.GetCaptainTitle\] \[Root.GetLeaderName\]'s EVA suit, as \[Root.Leader.GetSheHe\] looks around bemused for several moments before the wisp leaves \[Root.Leader.GetHerHim\] and rejoins the rest of the cloud.

The \[Root.Owner.GetCaptainTitle\] is dazed, but believes the wisps are in some way sapient and may be the key to escaping the vessel's interior.

## Options (2)

1. Attempt a dialogue.
2. Investigate countermeasures.

## Option 1 of 2: Attempt a dialogue.

Button text key: `STH_theCrossing_event.30.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theCrossing_event.40](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.40.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.40.md) (`STH_theCrossing_event.40`)

## Option 2 of 2: Investigate countermeasures.

Button text key: `STH_theCrossing_event.30.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_theCrossing_event.50](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.50.md) after 1 days

### Triggers events

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.50.md) (`STH_theCrossing_event.50`)

## Triggered By (2)

Events that fire this event:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`) - via option 2 "Investigate the interior."
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.20.md) (`STH_theCrossing_event.20`) - via option 1 "Investigate the interior."

## Triggers (2)

Events this event fires:

- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.40.md) (`STH_theCrossing_event.40`) - from option 1
- [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.50.md) (`STH_theCrossing_event.50`) - from option 2

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.1.md) (`STH_theCrossing_event.1`)
- depth 1: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.10.md) (`STH_theCrossing_event.10`)
- depth 2: [The Crossing](https://www.stnewhorizons.org/ai/events/STH_theCrossing_event.30.md) (`STH_theCrossing_event.30`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
