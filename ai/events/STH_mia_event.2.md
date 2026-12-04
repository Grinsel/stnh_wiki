# \[This.GetName\] fleet severely damaged

- **Type:** Event
- **ID:** `STH_mia_event.2`
- **Listed in:** [Events > STH_mia_event](https://www.stnewhorizons.org/ai/events/groups/sth-mia-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mia_event&selectedEvent=STH_mia_event.2](https://www.stnewhorizons.org/events.html?namespace=STH_mia_event&selectedEvent=STH_mia_event.2)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_mia_event` (faction: generic, category: misc, 6 events)
- **Title:** \[This.GetName\] fleet severely damaged (text key `STH_mia_event.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_shipTug` ([image](https://www.stnewhorizons.org/pictures/shipTug.webp))
- **Source file:** `STH_missing_in_action_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

After being forced to make a sudden and poorly prepared jump to warp \[This.GetName\]'s warp drives are mostly fried and the fleet currently lacks some of the needed parts and materials to fully repair the damage.

This will result in a significantly increased time for the fleet to return to duty unless we send a ship to help them with the needed repairs.

**Condition** (this text is used if):

- **Not:** Fleet flag *"STH_missing_in_action_fleet_1_1_ship"* is set

## Description variant 2 of 2

After being forced to make a sudden and poorly prepared jump to warp \[This.GetName\]'s warp drive is mostly fried and the fleet currently lacks some of the needed parts and materials to fully repair the damage.

This will result in a significantly increased time for the fleet to return to duty unless we send a ship to help them with the needed repairs.

**Condition** (this text is used if):

- Fleet flag *"STH_missing_in_action_fleet_1_1_ship"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Count Owned Ship:**
    - `count = 1`
- **Then do:**
  - **Set Timed Fleet Flag:**
    - Flag: STH Missing In Action Fleet 1 1 Ship
    - `days = 60`
- +720 Set Mia Return Delay
- Set fleet flag *"STH_missing_in_action_fleet_1"*

## Options (2)

1. Prepare a repair ship.
2. No ship can be spared. They are on their own.

## Option 1 of 2: Prepare a repair ship.

Button text key: `STH_mia_event.2.a`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Send a repair ship to damaged mia fleet
    - Location: Owner.Capital Scope

## Option 2 of 2: No ship can be spared. They are on their own.

Button text key: `STH_mia_event.2.b`

### Effects

- Remove global flag *"STH_mia_event.1"*

## Triggered By (1)

Events that fire this event:

- [`STH_mia_event.1`](https://www.stnewhorizons.org/ai/events/STH_mia_event.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_mia_event.1`](https://www.stnewhorizons.org/ai/events/STH_mia_event.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_mia_event.1`](https://www.stnewhorizons.org/ai/events/STH_mia_event.1.md)
- depth 1: [\[This.GetName\] fleet severely damaged](https://www.stnewhorizons.org/ai/events/STH_mia_event.2.md) (`STH_mia_event.2`) <- **this event**

## Flags set by this event

`STH_missing_in_action_fleet_1`, `STH_missing_in_action_fleet_1_1_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
