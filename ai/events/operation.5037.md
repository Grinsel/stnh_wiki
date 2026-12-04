# Operation Exposed

- **Type:** Event
- **ID:** `operation.5037`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5037](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5037)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Operation Exposed (text key `operation.5037.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_cover_blown` ([image](https://www.stnewhorizons.org/pictures/cover_blown.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Our worst fears have come to pass: the recent loss of our operatives in the \[snuffedout_country.GetName\] has exposed large parts of Operation \[fromfrom.GetName\].

All our Spy Networks are carefully arranged so that under normal circumstances, only very flimsy evidence could ever implicate us in the covert activities we carry out. However, in this instance we cannot be entirely sure what Intel may have been given away; nor can we know how the \[snuffedout_country.GetAdj\] might choose to respond.

**Condition** (this text is used if):

- **The source's source:**
  - **Not:** Has Espionage Category: Provocation

## Description variant 2 of 2

The recent loss of our operatives in the \[snuffedout_country.GetName\] has had some dire consequences: our entire operation has been exposed.

Our Spy Networks are carefully managed so that under normal circumstances, they afford us some level of deniability. However, on this occasion our actions were serious enough that the \[snuffedout_country.GetAdj\] are unlikely to ignore even circumstantial evidence which may lead back to us. We do not know precisely how they will respond, but we should prepare for the worst.

**Condition** (this text is used if):

- **The source's source:**
  - Has Espionage Category: Provocation

## Trigger Conditions

The event can only fire if:

- The source's source exists
- Target "snuffedout country" exists

## Options (1)

1. Curses!

## Option 1 of 1: Curses!

Button text key: `CURSES`

### Effects

- **The source's source:**
  - Destroy Espionage Operation: This

## Triggered By (1)

Events that fire this event:

- [Snuffed Out](https://www.stnewhorizons.org/ai/events/operation.5035.md) (`operation.5035`) - via option 1 "Make it so."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- depth 2: [Snuffed Out](https://www.stnewhorizons.org/ai/events/operation.5035.md) (`operation.5035`)
- depth 3: [Operation Exposed](https://www.stnewhorizons.org/ai/events/operation.5037.md) (`operation.5037`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
