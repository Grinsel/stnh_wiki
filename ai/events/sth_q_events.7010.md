# Tutorial: Assigning Assets

- **Type:** Event
- **ID:** `sth_q_events.7010`
- **Listed in:** [Events > sth_q_events](https://www.stnewhorizons.org/ai/events/groups/sth-q-events.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7010](https://www.stnewhorizons.org/events.html?namespace=sth_q_events&selectedEvent=sth_q_events.7010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_q_events` (faction: q, category: misc, 42 events)
- **Title:** Tutorial: Assigning Assets (text key `tutorial.2010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `q_room` ([image](https://www.stnewhorizons.org/pictures/q_room.webp))
- **Source file:** `STH_q.txt`

## Description

Assets are valuable agents and artifacts which provide different effects for our Espionage activities. They work within the Spy Network and may be assigned to Operations, where they can open up new opportunities or else help us out of trouble.

We may receive Assets through events, or by performing the Acquire Asset Operation.

## Trigger Conditions

The event can only fire if:

- Is Tutorial Level: more than 1
- **Not:** Country flag *"espionage_tutorial_assigning_assets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"espionage_tutorial_assigning_assets"*

## Options (1)

1. OK

## Option 1 of 1: OK

Button text key: `OK`

## Triggered By (1)

Events that fire this event:

- [Asset Acquired](https://www.stnewhorizons.org/ai/events/operation.1006.md) (`operation.1006`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Asset Acquired](https://www.stnewhorizons.org/ai/events/operation.1006.md) (`operation.1006`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Asset Acquired](https://www.stnewhorizons.org/ai/events/operation.1006.md) (`operation.1006`)
- depth 1: [Tutorial: Assigning Assets](https://www.stnewhorizons.org/ai/events/sth_q_events.7010.md) (`sth_q_events.7010`) <- **this event**

## Flags set by this event

`espionage_tutorial_assigning_assets`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
