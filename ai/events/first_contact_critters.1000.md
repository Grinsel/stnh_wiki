# first_contact_critters.1000

- **Type:** Event
- **ID:** `first_contact_critters.1000`
- **Listed in:** [Events > first_contact_critters](https://www.stnewhorizons.org/ai/events/groups/first-contact-critters.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=first_contact_critters&selectedEvent=first_contact_critters.1000](https://www.stnewhorizons.org/events.html?namespace=first_contact_critters&selectedEvent=first_contact_critters.1000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `first_contact_critters` (faction: generic, category: misc, 2 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_NPC_country_types_events.txt`

## Trigger Conditions

The event can only fire if:

- Is not a normal country
- First Contact Handled: **no**
- **Not:** Has communications with The source

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The source:**
    - Country type is **Unaffected Race** OR Country flag *"stnh_sleeping_giant"* is set
- **Then do:**
  - Establish Communications No Message: From
  - **The source:**
    - Remember this as target *"contact_empire"*
  - Trigger event [action.1](https://www.stnewhorizons.org/ai/events/action.1.md)
- **Set Timed Relation Flag:**
  - Flag: Just Encountered
  - Who: From
  - `days = 5`
- **If the following is true:**
  - **None of the following:**
    - Country type is **Primitive**
    - **The source:**
      - Country type is **Primitive**
- **Then do:**
  - Trigger event [first_contact_critters.1001](https://www.stnewhorizons.org/ai/events/first_contact_critters.1001.md) after 5 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_first_contact`

## Triggers (2)

Events this event fires:

- [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`) - from the event's own effects (not a specific option)
- [`first_contact_critters.1001`](https://www.stnewhorizons.org/ai/events/first_contact_critters.1001.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 58 events linked by triggering. Chain start: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Special Project Completed](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.502.md) (`STH_minor_anomaly.502`)
- depth 1: [First Contact](https://www.stnewhorizons.org/ai/events/action.1.md) (`action.1`)
- depth 2: [`first_contact_critters.1000`](https://www.stnewhorizons.org/ai/events/first_contact_critters.1000.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
