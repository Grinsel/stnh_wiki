# Communications Established

- **Type:** Event
- **ID:** `action.11`
- **Listed in:** [Events > action](https://www.stnewhorizons.org/ai/events/groups/action.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.11](https://www.stnewhorizons.org/events.html?namespace=action&selectedEvent=action.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `action` (faction: generic, category: misc, 78 events)
- **Title:** Communications Established (text key `action.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_throne_room` ([image](https://www.stnewhorizons.org/pictures/throne_room.webp))
- **Source file:** `on_action_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

After successfully translating their language, we have established communications with the \[From.From.GetName\]. Diplomatic channels are now open and all hostilities have been terminated.

**Condition** (this text is used if):

- **The source's source:**
  - **None of the following:**
    - **Has Relation Flag:**
      - Who: Root
      - Flag: AbandonedRefugees

## Description variant 2 of 2

After successfully translating their language, we have established communications with the \[From.From.GetName\]. As we open diplomatic channels we recognize them as the refugees we once abandoned. All hostilities have been terminated for now.

**Condition** (this text is used if):

- **The source's source:**
  - **Has Relation Flag:**
    - Who: Root
    - Flag: AbandonedRefugees

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"day_0"* is set
- **The source's source:**
  - **Not:** Country flag *"day_0"* is set
  - Is a normal country OR Country type is **Enclave**
- **None of the following:**
  - Country flag *"first_contact_completed"* is set
  - *@fromfrom = true*

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Trigger event [action.13](https://www.stnewhorizons.org/ai/events/action.13.md)
  - Remember this as target *"contact_empire"*

## Options (3)

1. Excellent.
2. Worrying.
3. OK

## Option 1 of 3: Excellent.

Button text key: `action.11.a`

### Shows if

The option is only shown if:

- **The source's source:**
  - **None of the following:**
    - **Has Relation Flag:**
      - Who: Root
      - Flag: AbandonedRefugees

### Effects

- **If the following is true:**
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
- **Then do:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 15`
    - `min = 40`
    - `max = 100`
- **Otherwise:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 10`
    - `min = 40`
    - `max = 100`
- ***Behind the scenes:***
  - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)
  - Trigger event [STH_militaryship.200](https://www.stnewhorizons.org/ai/events/STH_militaryship.200.md) after 30 days (random delay up to 5 days)

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- [`STH_militaryship.200`](https://www.stnewhorizons.org/ai/events/STH_militaryship.200.md)

## Option 2 of 3: Worrying.

Button text key: `WORRYING`

### Shows if

The option is only shown if:

- **The source's source:**
  - **Has Relation Flag:**
    - Who: Root
    - Flag: AbandonedRefugees
- **None of these:**
  - Has **Fanatic Xenophobe** ethic
  - Has **Xenophobe** ethic

### Effects

- **If the following is true:**
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
- **Then do:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 15`
    - `min = 40`
    - `max = 100`
- **Otherwise:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 10`
    - `min = 40`
    - `max = 100`
- ***Behind the scenes:***
  - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)

## Option 3 of 3: OK

Button text key: `OK`

### Shows if

The option is only shown if:

- **The source's source:**
  - **Has Relation Flag:**
    - Who: Root
    - Flag: AbandonedRefugees
- Has **Fanatic Xenophobe** ethic OR Has **Xenophobe** ethic

### Effects

- **If the following is true:**
  - Has **Xenophile** ethic OR Has **Fanatic Xenophile** ethic
- **Then do:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 15`
    - `min = 40`
    - `max = 100`
- **Otherwise:**
  - **Gain monthly resources (scaled):**
    - Resource: Influence
    - `value = 10`
    - `min = 40`
    - `max = 100`
- ***Behind the scenes:***
  - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)

### Triggers events

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)

## Triggers (3)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from option 1, option 2, option 3
- [Communications Established](https://www.stnewhorizons.org/ai/events/action.13.md) (`action.13`) - from the event's own effects (not a specific option)
- [`STH_militaryship.200`](https://www.stnewhorizons.org/ai/events/STH_militaryship.200.md) - from option 1

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [Communications Established](https://www.stnewhorizons.org/ai/events/action.11.md) (`action.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
