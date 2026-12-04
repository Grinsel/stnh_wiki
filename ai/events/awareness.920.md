# Who Watches the Watchers?

- **Type:** Event
- **ID:** `awareness.920`
- **Listed in:** [Events > awareness](https://www.stnewhorizons.org/ai/events/groups/awareness.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.920](https://www.stnewhorizons.org/events.html?namespace=awareness&selectedEvent=awareness.920)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `awareness` (faction: generic, category: war, 13 events)
- **Title:** Who Watches the Watchers? (text key `awareness.920.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `GFX_evt_observation` ([image](https://www.stnewhorizons.org/pictures/observation.webp))
- **Source file:** `pre_ftl_awareness_events.txt`

## Description

We built an observation post around \[fromfrom.GetName\] to study its inhabitants, only to realize the \[contact_empire.GetSpeciesNamePlural\] are the ones studying us: they are fully aware of the existence of other alien species, and soon noticed the arrival of our \[root.GetScientistPlural\].

Our previous activity in this solar system must have alerted the \[fromfrom.owner.GetName\] to our presence. Efforts to keep our existence hidden are futile at this point.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"first_contact_completed"* is set
  - *@event_target = true*
  - `contact_empire = true`
  - **Target "contact empire":**
    - Country flag *"unplugged_pre_ftl_empire_flag"* is set
- Country type is **Fail text** OR Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"first_contact_completed"*
- *@event_target = true*
- `contact_empire = true`
- **Target "contact empire":**
  - Set country flag *"pre_ftl_initiating_contact"*

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `ACKNOWLEDGED`

### Effects

- ***Behind the scenes:***
  - Trigger event [action.2](https://www.stnewhorizons.org/ai/events/action.2.md)

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.2.md) (`action.2`)

## Triggered By (1)

Events that fire this event:

- [`preftl.41`](https://www.stnewhorizons.org/ai/events/preftl.41.md) - via its own effects (not a specific option)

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
- depth 3: [Who Watches the Watchers?](https://www.stnewhorizons.org/ai/events/awareness.920.md) (`awareness.920`) <- **this event**
- depth 3: [Exposed!](https://www.stnewhorizons.org/ai/events/awareness.910.md) (`awareness.910`)
- depth 4: [`preftl.41`](https://www.stnewhorizons.org/ai/events/preftl.41.md)
- depth 4: [`awareness.900`](https://www.stnewhorizons.org/ai/events/awareness.900.md)

## Flags set by this event

`first_contact_completed`, `pre_ftl_initiating_contact`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
