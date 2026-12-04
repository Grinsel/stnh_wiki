# Internal Security Operations Completed

- **Type:** Event
- **ID:** `STH_operations_fail.122`
- **Listed in:** [Events > STH_operations_fail](https://www.stnewhorizons.org/ai/events/groups/sth-operations-fail.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_operations_fail&selectedEvent=STH_operations_fail.122](https://www.stnewhorizons.org/events.html?namespace=STH_operations_fail&selectedEvent=STH_operations_fail.122)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_operations_fail` (faction: generic, category: misc, 7 events)
- **Title:** Internal Security Operations Completed (text key `STH_operations_fail.122.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `STH_operation_fail_events.txt`

## Description

After conducting a thorough sweep of the \[Root.GetName\], Spymaster \[from.spynetwork.leader.GetName\] reports having found no evidence of a widespread \[from.target.GetAdj\] spy network operating within our borders.

With no foreign operations to thwart, our $role_spymaster$ turned \[from.spynetwork.leader.GetHerHis\] attention inward, meticulously assessing the state of our internal security. Several suggested improvements have been included in \[from.spynetwork.leader.GetHerHis\] report.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Has active modifier **Improved Security**
- **Then do:**
  - Remove modifier **"Improved Security"**
- Apply modifier **"Improved Security"** for 3600 days
- Set country flag *"recent_counter_spy"* (2160 days)
- **The source -> Spynetwork:**
  - **Set Saved Date:**
    - Key: Recent Counter Spy
    - +2160 Days From Present
    - +2160 Expires

## Options (1)

1. Acknowledged.

## Option 1 of 1: Acknowledged.

Button text key: `ACKNOWLEDGED`

## After Effects

Executed after the player has picked an option (whichever it is):

- Destroy Espionage Operation: From

## Triggered By (1)

Events that fire this event:

- [Suspicious Activity Detected](https://www.stnewhorizons.org/ai/events/STH_operations_fail.120.md) (`STH_operations_fail.120`) - via option 1 "Investigate immediately."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Suspicious Activity Detected](https://www.stnewhorizons.org/ai/events/STH_operations_fail.120.md) (`STH_operations_fail.120`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Suspicious Activity Detected](https://www.stnewhorizons.org/ai/events/STH_operations_fail.120.md) (`STH_operations_fail.120`)
- depth 1: [Internal Security Operations Completed](https://www.stnewhorizons.org/ai/events/STH_operations_fail.122.md) (`STH_operations_fail.122`) <- **this event**

## Flags set by this event

`recent_counter_spy`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
