# \[This.GetName\] Now Active

- **Type:** Event
- **ID:** `STH_naval_museum.5034`
- **Listed in:** [Events > STH_naval_museum](https://www.stnewhorizons.org/ai/events/groups/sth-naval-museum.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5034](https://www.stnewhorizons.org/events.html?namespace=STH_naval_museum&selectedEvent=STH_naval_museum.5034)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_naval_museum` (faction: generic, category: misc, 115 events)
- **Title:** \[This.GetName\] Now Active (text key `STH_naval_museum.5004.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `this`
- **Picture:** `sth_GFX_evt_klingonShip` ([image](https://www.stnewhorizons.org/pictures/klingonShip.webp))
- **Source file:** `STH_naval_museum_events.txt`

## Description

Our engineers have confirmed that \[This.GetName\] is now operational, albeit operating with a skeleton crew and with a number of systems still undergoing maintenance. It will take a little while for the ships to get up to full speed.

## Trigger Conditions

The event can only fire if:

- The owner exists
- Fleet flag *"fleet_activation_in_progress"* is set

## Options (1)

1. Confirmed.

## Option 1 of 1: Confirmed.

Button text key: `STH_naval_museum.5004.a`

**Tooltip:** *The restored fleet will take some time to become fully operational and until that time will operate under normal parameters.* (key `STH_naval_museum.5004.a.tooltip`)

### Effects

- Set Event Locked: **no**
- Remove modifier **"Fleet has been Mothballed"**
- Remove fleet flag *"fleet_has_been_mothballed"*
- Remove fleet flag *"fleet_activation_in_progress"*
- **Every Owned Ship:**
  - Remove modifier **"Fleet has been Mothballed"**
  - Set Disabled: **no**
- Apply modifier **"Fleet Reactivated"** for 180 days

## Triggered By (1)

Events that fire this event:

- [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md) (`STH_naval_museum.5033`) - via option 1 "Reactivate \[kdf_reactive_fleet_potential_1.GetName\].", option 2 "Reactivate \[kdf_reactive_fleet_potential_2.GetName\].", option 3 "Reactivate \[kdf_reactive_fleet_potential_3.GetName\].", option 4 "Reactivate \[kdf_reactive_fleet_potential_4.GetName\]."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.1100.md) (`STH_naval_museum.1100`)
- depth 10: [wo' noH 'angweD](https://www.stnewhorizons.org/ai/events/STH_naval_museum.4001.md) (`STH_naval_museum.4001`)
- depth 11: [Reactivate a Mothballed Fleet](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5033.md) (`STH_naval_museum.5033`)
- depth 12: [\[This.GetName\] Now Active](https://www.stnewhorizons.org/ai/events/STH_naval_museum.5034.md) (`STH_naval_museum.5034`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
