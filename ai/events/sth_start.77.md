# Start Conditions

- **Type:** Event
- **ID:** `sth_start.77`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.77](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.77)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** Start Conditions (text key `sth_start.77.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_ship_in_orbit` ([image](https://www.stnewhorizons.org/pictures/ship_in_orbit.webp))
- **Source file:** `STH_start.txt`

## Description

Start a playthrough with a number or all of the minor and primitive races set to use static population growth. These countries will not add to the late game population density of the galaxy unless they progress to a full power or are absorbed into another larger empire, such as the UFP or Dominion. It is theorised that pop size contributes to late game lag.

Dev Note: Use at own risk and does not guarentee improved performance whilst in trial mode.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Sth Mirror Maps: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"STNH_ALL_PRIMS"*
- *Log: "sth_start.77"*

## Options (6)

1. Set all Minors to Static.
2. Randomly set Minors to Static.
3. Set all Minors to Static (Add periodic pop increase).
4. Randomly set Minors to Static (Add periodic pop increase).
5. No Static Empires.
6. Return to previous screen.

## Option 1 of 6: Set all Minors to Static.

Button text key: `sth_start.77.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.78](https://www.stnewhorizons.org/ai/events/sth_start.78.md)

### Triggers events

- [`sth_start.78`](https://www.stnewhorizons.org/ai/events/sth_start.78.md)

## Option 2 of 6: Randomly set Minors to Static.

Button text key: `sth_start.77.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.79](https://www.stnewhorizons.org/ai/events/sth_start.79.md)

### Triggers events

- [`sth_start.79`](https://www.stnewhorizons.org/ai/events/sth_start.79.md)

## Option 3 of 6: Set all Minors to Static (Add periodic pop increase).

Button text key: `sth_start.77.c`

### Effects

- Set global flag *"static_pop_spawn_on"*
- ***Behind the scenes:***
  - Trigger event [sth_start.78](https://www.stnewhorizons.org/ai/events/sth_start.78.md)

### Triggers events

- [`sth_start.78`](https://www.stnewhorizons.org/ai/events/sth_start.78.md)

### Flags set

`static_pop_spawn_on`

## Option 4 of 6: Randomly set Minors to Static (Add periodic pop increase).

Button text key: `sth_start.77.d`

### Effects

- Set global flag *"static_pop_spawn_on"*
- ***Behind the scenes:***
  - Trigger event [sth_start.79](https://www.stnewhorizons.org/ai/events/sth_start.79.md)

### Triggers events

- [`sth_start.79`](https://www.stnewhorizons.org/ai/events/sth_start.79.md)

### Flags set

`static_pop_spawn_on`

## Option 5 of 6: No Static Empires.

Button text key: `sth_start.77.f`

**Tooltip:** *This experience is recommended for the full experience, with no empires downgraded to static. Run at own risk.* (key `sth_start.77.f.tooltip`)

### Effects

- Set global flag *"sth_full_experience"*
- *Log: "STH FULL EXP SELECTED"*
- **For every country:**
  - **Where:**
    - Has valid civic: **Domestic Focus**
  - *Log: "Civic - Removed Static Empire : \[This.GetName\] - \[This.Capital.GetName\]"*
  - Force Remove Civic: Domestic Focus

### Flags set

`sth_full_experience`

## Option 6 of 6: Return to previous screen.

Button text key: `sth_start.77.e`

### Effects

- ***Behind the scenes:***
  - Trigger event [sth_start.50](https://www.stnewhorizons.org/ai/events/sth_start.50.md)

### Triggers events

- [Good. Let them keep watching the wrong stars.](https://www.stnewhorizons.org/ai/events/sth_start.50.md) (`sth_start.50`)

## Triggers (3)

Events this event fires:

- [Good. Let them keep watching the wrong stars.](https://www.stnewhorizons.org/ai/events/sth_start.50.md) (`sth_start.50`) - from option 6
- [`sth_start.78`](https://www.stnewhorizons.org/ai/events/sth_start.78.md) - from option 1, option 3
- [`sth_start.79`](https://www.stnewhorizons.org/ai/events/sth_start.79.md) - from option 2, option 4

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`sth_pulse.400`](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md)
- depth 4: [Good. Let them keep watching the wrong stars.](https://www.stnewhorizons.org/ai/events/sth_start.50.md) (`sth_start.50`)
- depth 5: [Start Conditions](https://www.stnewhorizons.org/ai/events/sth_start.77.md) (`sth_start.77`) <- **this event**

## Flags set by this event

`static_pop_spawn_on`, `sth_full_experience`, `STNH_ALL_PRIMS`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
