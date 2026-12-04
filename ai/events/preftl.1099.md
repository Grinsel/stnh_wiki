# preftl.1099

- **Type:** Event
- **ID:** `preftl.1099`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1099](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.1099)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `first_contact_dlc_situation_events.txt`

## Trigger Conditions

The event can only fire if:

- Country type is **Primitive**
- Country flag *"early_space_age"* is set OR Country flag *"ignore_space_age_requirement"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has Awareness: at least 100
- **Then do:**
  - Set country flag *"knew_of_aliens"*
- **If the following is true:**
  - Country flag *"ignore_space_age_requirement"* is set
- **Then do:**
  - **The capital planet -> The star system -> The owner:**
    - Trigger event [preftl.180](https://www.stnewhorizons.org/ai/events/preftl.180.md) after 1 days
- **Otherwise, if:**
  - Pre Ftl Is Observed By System Owner: **yes**
  - Country flag *"open_technological_enlightenment_pact"* is set
- **Then do:**
  - **The capital planet -> Observation Outpost Owner:**
    - Trigger event [preftl.1105](https://www.stnewhorizons.org/ai/events/preftl.1105.md)
- **Otherwise, if:**
  - Pre Ftl Is Observed By System Owner: **yes**
  - **Not:** Country flag *"open_technological_enlightenment_pact"* is set
- **Then do:**
  - **The capital planet -> Observation Outpost Owner:**
    - Trigger event [preftl.1100](https://www.stnewhorizons.org/ai/events/preftl.1100.md)
- **Otherwise, if:**
  - Pre Ftl Not Observed By System Owner: **yes**
- **Then do:**
  - **The capital planet -> The star system -> The owner:**
    - Trigger event [preftl.180](https://www.stnewhorizons.org/ai/events/preftl.180.md) after 1 days
- **Otherwise:**
  - **The root scope:**
    - Stnh Achieve Ftl Effect: **yes**

## Triggered By (3)

Events that fire this event:

- [Incoming Transmission](https://www.stnewhorizons.org/ai/events/observation.111.md) (`observation.111`) - via its own effects (not a specific option)
- [Missile Strikes Observation Post!](https://www.stnewhorizons.org/ai/events/observation.112.md) (`observation.112`) - via its own effects (not a specific option)
- [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/preftl.180.md) (`preftl.180`) - from the event's own effects (not a specific option)
- [The Space Age](https://www.stnewhorizons.org/ai/events/preftl.1100.md) (`preftl.1100`) - from the event's own effects (not a specific option)
- [Enlightenment Completed](https://www.stnewhorizons.org/ai/events/preftl.1105.md) (`preftl.1105`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 30 events linked by triggering. Chain start: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`preftl.0`](https://www.stnewhorizons.org/ai/events/preftl.0.md)
- depth 1: [`preftl.1099`](https://www.stnewhorizons.org/ai/events/preftl.1099.md) <- **this event**

## Flags set by this event

`knew_of_aliens`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
