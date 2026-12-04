# sth_start.78

- **Type:** Event
- **ID:** `sth_start.78`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.78](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.78)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_start.txt`

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Sth Mirror Maps: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "sth_start.78"*
- **For every country:**
  - **Where:**
    - Is Minor Country: **yes**
    - Is player-controlled
    - **Not:** Has valid civic: **Domestic Focus**
  - Force Add Civic: Domestic Focus
  - Set country flag *"sth_minor_country"*
  - Set country flag *"start_77_static_minor"*
  - *Log: "\[This.GetName\] - start 78 - set to static_minorRace"*
- **For every country:**
  - **Where:**
    - Is Medium Country: **yes**
    - Is player-controlled
    - **Not:** Has valid civic: **Domestic Focus**
  - Set country flag *"sth_medium_country"*
  - Set country flag *"start_77_static_minor"*
  - Force Add Civic: Domestic Focus
  - *Log: "\[This.GetName\] - start 78 - set to static_minorRace"*

## Triggered By (2)

Events that fire this event:

- [Good. Let them keep watching the wrong stars.](https://www.stnewhorizons.org/ai/events/sth_start.50.md) (`sth_start.50`) - via option 10 "Convert all Minors Empires to Static Empires."
- [Start Conditions](https://www.stnewhorizons.org/ai/events/sth_start.77.md) (`sth_start.77`) - via option 1 "Set all Minors to Static.", option 3 "Set all Minors to Static (Add periodic pop increase)."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`sth_pulse.400`](https://www.stnewhorizons.org/ai/events/sth_pulse.400.md)
- depth 4: [Good. Let them keep watching the wrong stars.](https://www.stnewhorizons.org/ai/events/sth_start.50.md) (`sth_start.50`)
- depth 5: [`sth_start.78`](https://www.stnewhorizons.org/ai/events/sth_start.78.md) <- **this event**

## Flags set by this event

`start_77_static_minor`, `sth_medium_country`, `sth_minor_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
