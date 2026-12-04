# STH_technology.3020

- **Type:** Event
- **ID:** `STH_technology.3020`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3020](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3020)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Is at peace
- **None of these:**
  - **The owner:**
    - Has adopted tradition **Supremacy Traditions Finished**
  - Has Faster Than Warp Drive: **yes**
- The star system exists
- **The star system:**
  - **Is Surveyed:**
    - Who: Root.Owner
    - Status: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFromFrom:**
  - *Log: "FromFromFrom.GetName"*
- **The star system:**
  - *Log: "solar_system.GetName"*
- Remember this as target *"jump_ship"*
- **Set Timed Ship Flag:**
  - Flag: Jump Ship
  - `days = 1`
- **If the following is true:**
  - **None of these:**
    - **The owner:**
      - Has adopted tradition **Supremacy Traditions Finished**
    - Has Faster Than Warp Drive: **yes**
- **Then do:**
  - **Randomly choose one of:**
    - **30:**
      - **Modifier:**
        - `factor = 2.5`
        - The star system exists
        - **The star system:**
          - **Is Surveyed:**
            - Who: Root.Owner
            - Status: **no**
    - **70:**
      - Trigger event [STH_technology.3021](https://www.stnewhorizons.org/ai/events/STH_technology.3021.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_jump_drive`

## Triggers (1)

Events this event fires:

- [`STH_technology.3021`](https://www.stnewhorizons.org/ai/events/STH_technology.3021.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_technology.3020`](https://www.stnewhorizons.org/ai/events/STH_technology.3020.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.3020`](https://www.stnewhorizons.org/ai/events/STH_technology.3020.md) <- **this event**
- depth 1: [`STH_technology.3021`](https://www.stnewhorizons.org/ai/events/STH_technology.3021.md)
- depth 2: [Warp Drive Overload - Hull Damage](https://www.stnewhorizons.org/ai/events/STH_technology.3022.md) (`STH_technology.3022`)
- depth 2: [Warp Drive Overload - Warp Drive](https://www.stnewhorizons.org/ai/events/STH_technology.3023.md) (`STH_technology.3023`)
- depth 2: [Warp Drive Overload - Major Power loss!](https://www.stnewhorizons.org/ai/events/STH_technology.3024.md) (`STH_technology.3024`)
- depth 2: [Warp Drive Overload](https://www.stnewhorizons.org/ai/events/STH_technology.3025.md) (`STH_technology.3025`)

## Flags set by this event

`jump_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
