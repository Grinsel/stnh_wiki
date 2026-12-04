# A Diplomatic Solution

- **Type:** Event
- **ID:** `operation.5011`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5011](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** A Diplomatic Solution (text key `operation.5011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_spymaster` ([image](https://www.stnewhorizons.org/pictures/spymaster.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Spymaster \[fromfrom.spynetwork.leader.GetName\] and \[fromfrom.spynetwork.leader.GetHisHer\] colleagues have smoothed over our operatives' awkward intrusion into the \[fromfrom.target.GetName\].

It's possible that in private, the \[fromfrom.target.GetName\] sees our excuses for the pack of lies they are. As far as outward appearances are concerned, however: we are considered to be 'in the clear'.

**Condition** (this text is used if):

- Is not a Hive Mind

## Description variant 2 of 2

We have successfully negotiated our way out of the diplomatically awkward intrusion into the \[fromfrom.target.GetName\].

It's possible that in private, the \[fromfrom.target.GetName\] does not lend any credibility to our excuses at all, but from an outside perspective: we are considered to be 'in the clear' for now.

**Condition** (this text is used if):

- Is a Hive Mind

## Trigger Conditions

The event can only fire if:

- The source's source exists

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

## Triggered By (1)

Events that fire this event:

- [Apprehended by \[patrol_drone.GetNamePlural\]](https://www.stnewhorizons.org/ai/events/operation.5010.md) (`operation.5010`) - via option 1 "We must trust in diplomacy.", option 2 "We must trust in diplomacy.", option 3 "We must trust in diplomacy.", option 4 "Deploy our Asset."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Apprehended by \[patrol_drone.GetNamePlural\]](https://www.stnewhorizons.org/ai/events/operation.5010.md) (`operation.5010`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Apprehended by \[patrol_drone.GetNamePlural\]](https://www.stnewhorizons.org/ai/events/operation.5010.md) (`operation.5010`)
- depth 1: [A Diplomatic Solution](https://www.stnewhorizons.org/ai/events/operation.5011.md) (`operation.5011`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
