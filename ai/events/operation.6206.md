# Hostiles in \[privateer_system.GetName\]!

- **Type:** Event
- **ID:** `operation.6206`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.6206](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.6206)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Hostiles in \[privateer_system.GetName\]! (text key `operation.6206.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:privateer_system`
- **Picture:** `GFX_evt_pirates_attacking_cargo` ([image](https://www.stnewhorizons.org/pictures/pirates_attacking_cargo.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

A group of heavily armed privateers has established a presence in the \[privateer_system.GetName\] system! Little more than pirates, these lowlifes have immediately begun targeting our shipping passing through the system. Intelligence strongly suspects that they were supplied with ships and weapons by an outside power.

**Condition** (this text is used if):

- Is not a Hive Mind
- Is not a Machine Empire

## Description variant 2 of 3

A small group of malfunctioning units have separated themselves from the main intelligence of the \[Root.GetName\], and sought refuge in the \[privateer_system.GetName\] system inside our space. These units have become irredeemably corrupted, and they now use crude spacecraft supplied to them by a foreign power to raid everything in the system for spare parts and resources.

**Condition** (this text is used if):

- Is a Machine Empire

## Description variant 3 of 3

A rare genetic mutation present in a small number of \[target.GetIndividualNamePlural\] has allowed them to partly sever their connection to the \[target.GetGestaltEntityName\] without being rendered comatose. As these rogue \[target.GetIndividualNamePlural\] would perish if they ventured too far from the \[target.GetGestaltEntityName\]'s influence, they have established themselves in the \[privateer_system.GetName\] system within our borders. The weapons and ships they are using must have been supplied by a foreign power!

**Condition** (this text is used if):

- Is a Hive Mind

## Options (1)

1. Who is responsible for this?

## Option 1 of 1: Who is responsible for this?

Button text key: `operation.6206.a`

## Triggered By (1)

Events that fire this event:

- [`operation.6204`](https://www.stnewhorizons.org/ai/events/operation.6204.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`operation.6204`](https://www.stnewhorizons.org/ai/events/operation.6204.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`operation.6204`](https://www.stnewhorizons.org/ai/events/operation.6204.md)
- depth 1: [Privateers Active](https://www.stnewhorizons.org/ai/events/operation.6205.md) (`operation.6205`)
- depth 1: [Hostiles in \[privateer_system.GetName\]!](https://www.stnewhorizons.org/ai/events/operation.6206.md) (`operation.6206`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
