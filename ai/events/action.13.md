# Communications Established

- **Type:** Event
- **ID:** `action.13`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.13](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Communications Established (text key `action.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_throne_room` ([image](https://www.stnewhorizons.org/pictures/throne_room.webp))
- **Source file:** `on_action_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

We are receiving a transmission from the \[From.GetName\]! They appear to have successfully translated our language. Diplomatic channels are now open and all hostilities between us have ceased for the moment.

**Condition** (this text is used if):

- **The source:**
  - **None of these:**
    - Country type is **Nomad**
    - **Has Relation Flag:**
      - Who: Root
      - Flag: AbandonedRefugees

## Description variant 2 of 2

We are receiving a transmission from the \[From.GetName\]! They appear to have successfully translated our language. As they open channels, we can recognize them as the refugees we once abandoned. Hostilities between us have ceased for the moment.

**Condition** (this text is used if):

- **The source:**
  - **Has Relation Flag:**
    - Who: Root
    - Flag: AbandonedRefugees

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"day_0"* is set
- **The source:**
  - **Not:** Country flag *"day_0"* is set
  - Is a normal country OR Country type is **Nomad** OR Country type is **Enclave**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Remember this as target *"contact_empire"*

## Options (3)

1. Interesting.
2. Worrying.
3. Not them again...

## Option 1 of 3: Interesting.

Button text key: `action.13.a`

### Shows if

The option is only shown if:

- **The source:**
  - **None of the following:**
    - **Has Relation Flag:**
      - Who: Root
      - Flag: AbandonedRefugees

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The source:**
      - **Not:** Country type is **Nomad**
  - **Then do:**
    - Trigger event [action.100](https://www.stnewhorizons.org/ai/events/action.100.md)

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.100.md) (`action.100`)

## Option 2 of 3: Worrying.

Button text key: `WORRYING`

### Shows if

The option is only shown if:

- **The source:**
  - **Has Relation Flag:**
    - Who: Root
    - Flag: AbandonedRefugees

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The source:**
      - **Not:** Country type is **Nomad**
  - **Then do:**
    - Trigger event [action.100](https://www.stnewhorizons.org/ai/events/action.100.md)

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.100.md) (`action.100`)

## Option 3 of 3: Not them again...

Button text key: `action.13.c`

### Shows if

The option is only shown if:

- **The source:**
  - **Has Relation Flag:**
    - Who: Root
    - Flag: AbandonedRefugees
- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The source:**
      - **Not:** Country type is **Nomad**
  - **Then do:**
    - Trigger event [action.100](https://www.stnewhorizons.org/ai/events/action.100.md)

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.100.md) (`action.100`)

## Triggered By (2)

Events that fire this event:

- [Communications Established](https://www.stnewhorizons.org/ai/events/action.11.md) (`action.11`) - via its own effects (not a specific option)
- [`first_contact.1050`](https://www.stnewhorizons.org/ai/events/first_contact.1050.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.100.md) (`action.100`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [Communications Established](https://www.stnewhorizons.org/ai/events/action.11.md) (`action.11`)
- depth 3: [Communications Established](https://www.stnewhorizons.org/ai/events/action.13.md) (`action.13`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
