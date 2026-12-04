# Successful Cover-Up

- **Type:** Event
- **ID:** `operation.5036`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5036](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5036)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Successful Cover-Up (text key `operation.5036.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_spymaster` ([image](https://www.stnewhorizons.org/pictures/spymaster.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

Though it has greatly taxed the resources of Spymaster \[fromfrom.spynetwork.leader.GetName\]'s work in the \[snuffedout_country.GetName\], operational security has been reasserted. All loose ends have been covered; all cover identities discarded. A new team of operatives will take over from here, enacting a subtly different set of orders under our $role_spymaster$'s watchful gaze.

The \[snuffedout_country.GetAdj\], meanwhile, still seem oblivious to our presence.

## Trigger Conditions

The event can only fire if:

- The source's source exists
- Target "snuffedout country" exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Espionage Operation Progress Locked: **no**

## Options (1)

1. Good.

## Option 1 of 1: Good.

Button text key: `GOOD`

## Triggered By (1)

Events that fire this event:

- [Snuffed Out](https://www.stnewhorizons.org/ai/events/operation.5035.md) (`operation.5035`) - via option 1 "Make it so."

## Event Chain

Part of a chain of 20 events linked by triggering. Chain start: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[fromfrom.GetAdj\] Smear Campaign](https://www.stnewhorizons.org/ai/events/operation.3005.md) (`operation.3005`)
- depth 1: [Hostile Infiltration Detected](https://www.stnewhorizons.org/ai/events/espionage.1070.md) (`espionage.1070`)
- depth 2: [Snuffed Out](https://www.stnewhorizons.org/ai/events/operation.5035.md) (`operation.5035`)
- depth 3: [Successful Cover-Up](https://www.stnewhorizons.org/ai/events/operation.5036.md) (`operation.5036`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
