# STH_technology.3000

- **Type:** Event
- **ID:** `STH_technology.3000`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3000](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.3000)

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

- **None of the following:**
  - **The owner:**
    - Has adopted tradition **Supremacy Traditions Finished**
- Has Faster Than Warp Drive:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"jump_ship"*
- **Set Timed Ship Flag:**
  - Flag: Jump Ship
  - `days = 1`
- **If the following is true:**
  - **None of these:**
    - Has active modifier **Spore Drive Navigator**
    - Has active modifier **Spore Drive Navigator**
  - **None of these:**
    - Ship flag *"sh_spore_drive_navigator"* is set
    - Ship flag *"sh_spore_drive_navigator_tested"* is set
  - **None of the following:**
    - **The owner:**
      - Has adopted tradition **Supremacy Traditions Finished**
- **Then do:**
  - **Randomly choose one of:**
    - **65:**
    - **5:**
      - **Modifier:**
        - `factor = 10`
        - **The owner:**
          - Country flag *"undine_vanguard"* is set
      - **Modifier:**
        - `factor = 100`
        - **The owner:**
          - Has adopted tradition **Supremacy Traditions Finished**
    - **5:**
      - **Modifier:**
        - `factor = 0`
        - **The owner:**
          - Has researched **Experimental Quantum Slipstream Drive**
      - Trigger event [STH_technology.3001](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md)
    - **5:**
      - **Modifier:**
        - `factor = 0`
        - **Any one of:**
          - **The owner:**
            - Has researched **Experimental Transwarp Drive**
          - **The owner:**
            - Has researched **Experimental Quantum Slipstream Drive**
      - Trigger event [STH_technology.3001](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md)
    - **5:**
      - **Modifier:**
        - `factor = 0`
        - **Any one of:**
          - **The owner:**
            - Has researched **Advanced Containment System**
          - **The owner:**
            - Has researched **Experimental Transwarp Drive**
          - **The owner:**
            - Has researched **Experimental Quantum Slipstream Drive**
      - Trigger event [STH_technology.3001](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md)
    - **5:**
      - **Modifier:**
        - `factor = 0`
        - **Any one of:**
          - **The owner:**
            - Has researched **Advanced Containment System**
          - **The owner:**
            - Has researched **Experimental Quantum Slipstream Drive**
      - Trigger event [STH_technology.3001](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md)
    - **5:**
      - **Modifier:**
        - `factor = 0`
        - **Any one of:**
          - **The owner:**
            - Has researched **Advanced Containment System**
          - **The owner:**
            - Has researched **Experimental Quantum Slipstream Drive**
      - Trigger event [STH_technology.3001](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md)
    - **10:**
      - **Modifier:**
        - `factor = 0`
        - **The owner:**
          - Has researched **Experimental Quantum Slipstream Drive**
      - Trigger event [STH_technology.3001](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_jump_drive`

## Triggers (1)

Events this event fires:

- [`STH_technology.3001`](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [`STH_technology.3000`](https://www.stnewhorizons.org/ai/events/STH_technology.3000.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_technology.3000`](https://www.stnewhorizons.org/ai/events/STH_technology.3000.md) <- **this event**
- depth 1: [`STH_technology.3001`](https://www.stnewhorizons.org/ai/events/STH_technology.3001.md)
- depth 2: [Navigation Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3010.md) (`STH_technology.3010`)
- depth 2: [Hull Damage](https://www.stnewhorizons.org/ai/events/STH_technology.3011.md) (`STH_technology.3011`)
- depth 2: [Drive Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3012.md) (`STH_technology.3012`)
- depth 2: [Systems Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3013.md) (`STH_technology.3013`)
- depth 2: [Thrusters Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3014.md) (`STH_technology.3014`)
- depth 2: [Ship Failure](https://www.stnewhorizons.org/ai/events/STH_technology.3015.md) (`STH_technology.3015`)

## Flags set by this event

`jump_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
