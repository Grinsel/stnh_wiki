# A Subject Seeks Our Support

- **Type:** Event
- **ID:** `STH_subject.2`
- **Listed in:** [Events > STH_subject](https://www.stnewhorizons.org/ai/events/groups/sth-subject.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_subject&selectedEvent=STH_subject.2](https://www.stnewhorizons.org/events.html?namespace=STH_subject&selectedEvent=STH_subject.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_subject` (faction: generic, category: misc, 4 events)
- **Title:** A Subject Seeks Our Support (text key `STH_subject.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_bad` ([image](https://www.stnewhorizons.org/pictures/diplomacy_bad.webp))
- **Source file:** `STH_subject_events.txt`

## Description

Representatives of the \[event_target:sth_subject_requester.GetName\] have contacted us in secret. Their loyalty to the \[event_target:sth_subject_overlord.GetName\] has collapsed, and they seek our support should they rise for independence.

## Options (2)

1. We will consider their appeal.
2. This is not our conflict.

## Option 1 of 2: We will consider their appeal.

Button text key: `STH_subject.2.a`

**Tooltip:** *Open diplomacy with \[event_target:sth_subject_requester.GetName\] to offer native Support Independence.* (key `STH_subject.2.a.tooltip`)

## Option 2 of 2: This is not our conflict.

Button text key: `STH_subject.2.b`

## Triggered By (1)

Events that fire this event:

- [`STH_subject.1`](https://www.stnewhorizons.org/ai/events/STH_subject.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_subject.1`](https://www.stnewhorizons.org/ai/events/STH_subject.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_subject.1`](https://www.stnewhorizons.org/ai/events/STH_subject.1.md)
- depth 1: [A Subject Seeks Our Support](https://www.stnewhorizons.org/ai/events/STH_subject.2.md) (`STH_subject.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
