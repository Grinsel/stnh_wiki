# STH_onaction.1001

- **Type:** Event
- **ID:** `STH_onaction.1001`
- **Listed in:** [Events > STH_onaction](https://www.stnewhorizons.org/ai/events/groups/sth-onaction.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1001](https://www.stnewhorizons.org/events.html?namespace=STH_onaction&selectedEvent=STH_onaction.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_onaction` (faction: generic, category: misc, 65 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_onaction_events.txt`

## Trigger Conditions

The event can only fire if:

- The source exists
- Is a subject/vassal
- The overlord exists
- **The overlord:**
  - Is the same as The source

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"vassal_country"*
- **If the following is true:**
  - Country flag *"founded_a_merc_group"* is set
- **Then do:**
  - **The source:**
    - Set country flag *"inherited_merc_group"*
- **If the following is true:**
  - Recently Lost War: **yes**
  - **The source:**
    - Country flag *"the_dominion"* is set
- **Then do:**
  - Set country flag *"dominion_conquest"*
- **Otherwise:**
  - Set Appropriate Vassal Status: **yes**

## Triggered By (1)

Events that fire this event:

- [`STH_onaction.1005`](https://www.stnewhorizons.org/ai/events/STH_onaction.1005.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_onaction.1005`](https://www.stnewhorizons.org/ai/events/STH_onaction.1005.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_onaction.1005`](https://www.stnewhorizons.org/ai/events/STH_onaction.1005.md)
- depth 1: [`STH_onaction.1001`](https://www.stnewhorizons.org/ai/events/STH_onaction.1001.md) <- **this event**

## Flags set by this event

`dominion_conquest`, `inherited_merc_group`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
