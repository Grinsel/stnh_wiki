# Exposed!

- **Type:** Event
- **ID:** `awareness.910`
- **Listed in:** [Events > awareness](https://www.stnewhorizons.org/ai/events/groups/awareness.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.910](https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.910)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `awareness` (faction: generic, category: war, 13 events)
- **Title:** Exposed! (text key `awareness.910.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:contact_empire.capital_scope`
- **Picture:** `GFX_evt_failed_observation` ([image](https://www.stnewhorizons.org/pictures/failed_observation.webp))
- **Source file:** `pre_ftl_awareness_events.txt`

## Description

We have been careless, conducting operations in the \[contact_empire_system.GetName\] system without bothering to hide our activities. Despite their modest technology level, even the \[contact_empire.GetName\] have taken notice of our activity. First Contact is now unavoidable.

## Trigger Conditions

The event can only fire if:

- **None of the following:**
  - Country flag *"first_contact_completed"* is set
  - *@event_target = true*
  - `contact_empire = true`
- Country type is **Fail text** OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "contact empire":**
  - Set country flag *"pre_ftl_initiating_contact"*
  - **The capital planet -> The star system:**
    - Remember this as target *"contact_empire_system"*
- Set country flag *"first_contact_completed"*
- *@event_target = true*
- `contact_empire = true`

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `UNFORTUNATE`

### Effects

- ***Behind the scenes:***
  - Trigger event [action.2](https://www.stnewhorizons.org/ai/events/action.2.md)

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.2.md) (`action.2`)

## Triggered By (1)

Events that fire this event:

- [`awareness.900`](https://www.stnewhorizons.org/ai/events/awareness.900.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.2.md) (`action.2`) - from option 1

## Event Chain

Part of a chain of 9 events linked by triggering. Chain start: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1026.md) (`preftl_operation.1026`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1026.md) (`preftl_operation.1026`)
- depth 1: [`first_contact.6000`](https://www.stnewhorizons.org/ai/events/first_contact.6000.md)
- depth 2: [First Contact](https://www.stnewhorizons.org/ai/events/action.2.md) (`action.2`)
- depth 2: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1027.md) (`preftl_operation.1027`)
- depth 2: [Is There Life Out There?](https://www.stnewhorizons.org/ai/events/preftl_operation.1028.md) (`preftl_operation.1028`)
- depth 3: [Who Watches the Watchers?](https://www.stnewhorizons.org/ai/events/awareness.920.md) (`awareness.920`)
- depth 3: [Exposed!](https://www.stnewhorizons.org/ai/events/awareness.910.md) (`awareness.910`) <- **this event**
- depth 4: [`preftl.41`](https://www.stnewhorizons.org/ai/events/preftl.41.md)
- depth 4: [`awareness.900`](https://www.stnewhorizons.org/ai/events/awareness.900.md)

## Flags set by this event

`first_contact_completed`, `pre_ftl_initiating_contact`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
