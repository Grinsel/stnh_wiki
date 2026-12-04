# Dimensional Pocket

- **Type:** Event
- **ID:** `anomaly.210`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.210](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.210)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Dimensional Pocket (text key `anomaly.210.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_federation_fleet` ([image](https://www.stnewhorizons.org/pictures/federation_fleet.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The \[Root.GetName\] never made it all the way to \[From.From.From.GetName\] to study the anomalies surrounding it. The ship, along with Science Officer \[Root.GetLeaderName\] and crew, blinked out of existence as it was navigating the debris field.

And then reappeared minutes later.

\[Root.GetLeaderName\] reports that they found themselves, briefly, in some extra-dimensional space. External viewports revealed that they were surrounded by countless ships of alien design, suspended in a seemingly endless void. Before the crew could get their bearings, the vision abruptly faded and they found themselves back in regular space.

However, roughly half of the crew are missing - Science Officer \[Root.GetLeaderName\] speculates that they may have been selectively trapped, by some unknowable mechanism, in that strange space.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"dimensional_pocketed"*

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- **The leader:**
  - +200 Add Experience
- ***Behind the scenes:***
  - Trigger event [anomaly.211](https://www.stnewhorizons.org/ai/events/anomaly.211.md) after 33 days

### Triggers events

- [Dimensional Drift](https://www.stnewhorizons.org/ai/events/anomaly.211.md) (`anomaly.211`)

## Triggers (1)

Events this event fires:

- [Dimensional Drift](https://www.stnewhorizons.org/ai/events/anomaly.211.md) (`anomaly.211`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [Dimensional Pocket](https://www.stnewhorizons.org/ai/events/anomaly.210.md) (`anomaly.210`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Dimensional Pocket](https://www.stnewhorizons.org/ai/events/anomaly.210.md) (`anomaly.210`) <- **this event**
- depth 1: [Dimensional Drift](https://www.stnewhorizons.org/ai/events/anomaly.211.md) (`anomaly.211`)
- depth 2: [`anomaly.212`](https://www.stnewhorizons.org/ai/events/anomaly.212.md)

## Flags set by this event

`dimensional_pocketed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
