# grand_archive.200

- **Type:** Event
- **ID:** `grand_archive.200`
- **Listed in:** [Events > grand_archive](https://www.stnewhorizons.org/ai/events/groups/grand-archive.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.200](https://www.stnewhorizons.org/events.html?namespace=grand_archive&selectedEvent=grand_archive.200)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `grand_archive` (faction: generic, category: misc, 13 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `grand_archive_events.txt`

## Trigger Conditions

The event can only fire if:

- **The source:**
  - Is Capturable Space Critter Country Type: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Not:** Is Variable Set: Space Fauna Contacted
- **Then do:**
  - Set variable *"space_fauna_contacted"* = 1
- **Otherwise:**
  - Set variable *"space_fauna_contacted"* = 1

## Triggered By (1)

Events that fire this event:

- [Voidworms](https://www.stnewhorizons.org/ai/events/grand_archive.2006.md) (`grand_archive.2006`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Voidworms](https://www.stnewhorizons.org/ai/events/grand_archive.2006.md) (`grand_archive.2006`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Voidworms](https://www.stnewhorizons.org/ai/events/grand_archive.2006.md) (`grand_archive.2006`)
- depth 1: [`grand_archive.200`](https://www.stnewhorizons.org/ai/events/grand_archive.200.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
