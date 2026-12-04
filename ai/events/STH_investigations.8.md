# Black Hole Investigation

- **Type:** Event
- **ID:** `STH_investigations.8`
- **Listed in:** [Events > STH_investigations](https://www.stnewhorizons.org/ai/events/groups/sth-investigations.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.8](https://www.stnewhorizons.org/events.html?namespace=STH_investigations&selectedEvent=STH_investigations.8)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_investigations` (faction: generic, category: misc, 15 events)
- **Title:** Black Hole Investigation (text key `STH_investigations.8.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_blackHole` ([image](https://www.stnewhorizons.org/pictures/blackHole.webp))
- **Source file:** `STH_investigation_events.txt`

## Description

The \[Root.GetName\] Science Directorate has commissioned a new research mission to \[investigation_target_blackhole.GetName\] a black hole of some scientific interest to our researchers back on \[Root.capital_scope.GetName\].

We have been requested to dispatch a ship and crew to investigate spend some time scanning the stellar phenomenon.

## Trigger Conditions

The event can only fire if:

- **For any system within borders where:**
  - **The star:**
    - Star class is **Black Hole**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random System Within Border:**
  - **Where:**
    - **The star:**
      - Star class is **Black Hole**
  - **The star:**
    - Remember this as target *"investigation_target_nebula"*

## Options (2)

1. Dispatch a Starship.
2. Dispatch a Science Vessel.

## Option 1 of 2: Dispatch a Starship.

Button text key: `STH_investigations.8.a`

### Effects

- Set country flag *"investigation_target_blackhole"* (2000 days)
- **Enable special project:**
  - Name: Black Hole Investigation
  - Location: Event Target:Investigation Target Nebula

### Flags set

`investigation_target_blackhole`

## Option 2 of 2: Dispatch a Science Vessel.

Button text key: `STH_investigations.8.b`

### Effects

- Set country flag *"investigation_target_blackhole"* (2000 days)
- **Enable special project:**
  - Name: Black Hole Investigation
  - Location: Event Target:Investigation Target Nebula

### Flags set

`investigation_target_blackhole`

## Triggered By (1)

Events that fire this event:

- [`STH_investigations.1`](https://www.stnewhorizons.org/ai/events/STH_investigations.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_investigations.1`](https://www.stnewhorizons.org/ai/events/STH_investigations.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_investigations.1`](https://www.stnewhorizons.org/ai/events/STH_investigations.1.md)
- depth 1: [Nebula Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.2.md) (`STH_investigations.2`)
- depth 1: [Black Hole Investigation](https://www.stnewhorizons.org/ai/events/STH_investigations.8.md) (`STH_investigations.8`) <- **this event**

## Flags set by this event

`investigation_target_blackhole`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
