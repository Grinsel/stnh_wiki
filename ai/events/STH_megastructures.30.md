# STH_megastructures.30

- **Type:** Event
- **ID:** `STH_megastructures.30`
- **Listed in:** [Events > STH_megastructures](https://www.stnewhorizons.org/ai/events/groups/sth-megastructures.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.30](https://www.stnewhorizons.org/events.html?namespace=STH_megastructures&selectedEvent=STH_megastructures.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_megastructures` (faction: generic, category: misc, 14 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_megastructure_events.txt`

## Trigger Conditions

The event can only fire if:

- Has Recycle Megastructure: **yes**
- **FROM:**
  - Ship class is **Military Ship**
  - **None of these:**
    - Ship size is **Orbital Cannon**
    - Ship size is **Nor-Class Station**
    - Ship size is **Deep Space Station**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FROM:**
  - **Every Owned Ship:**
    - Remember this as target *"disband_fleet_ship"*
    - **If the following is true:**
      - **The owner:**
        - Starfleet Graphical Culture: **yes**
        - Has Recycle Megastructure 1: **yes**
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_megastructures.1](https://www.stnewhorizons.org/ai/events/STH_megastructures.1.md)
  - **Every Owned Ship:**
    - Remember this as target *"disband_fleet_ship"*
    - **If the following is true:**
      - **The owner:**
        - Starfleet Graphical Culture: **yes**
        - Has Recycle Megastructure 2: **yes**
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_megastructures.2](https://www.stnewhorizons.org/ai/events/STH_megastructures.2.md)
  - **Every Owned Ship:**
    - Remember this as target *"disband_fleet_ship"*
    - **If the following is true:**
      - **The owner:**
        - Klingon Graphical Culture: **yes**
        - Has Recycle Megastructure 1: **yes**
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_megastructures.3](https://www.stnewhorizons.org/ai/events/STH_megastructures.3.md)
  - **Every Owned Ship:**
    - Remember this as target *"disband_fleet_ship"*
    - **If the following is true:**
      - **The owner:**
        - Klingon Graphical Culture: **yes**
        - Has Recycle Megastructure 2: **yes**
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_megastructures.4](https://www.stnewhorizons.org/ai/events/STH_megastructures.4.md)
  - **Every Owned Ship:**
    - Remember this as target *"disband_fleet_ship"*
    - **If the following is true:**
      - **The owner:**
        - Romulan Graphical Culture: **yes**
        - Has Recycle Megastructure 1: **yes**
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_megastructures.5](https://www.stnewhorizons.org/ai/events/STH_megastructures.5.md)
  - **Every Owned Ship:**
    - Remember this as target *"disband_fleet_ship"*
    - **If the following is true:**
      - **The owner:**
        - Romulan Graphical Culture: **yes**
        - Has Recycle Megastructure 2: **yes**
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_megastructures.6](https://www.stnewhorizons.org/ai/events/STH_megastructures.6.md)
  - **Every Owned Ship:**
    - Remember this as target *"disband_fleet_ship"*
    - **If the following is true:**
      - **The owner:**
        - Is Borg Empire: **yes**
        - Has Recycle Megastructure 1: **yes**
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_megastructures.7](https://www.stnewhorizons.org/ai/events/STH_megastructures.7.md)
  - **Every Owned Ship:**
    - Remember this as target *"disband_fleet_ship"*
    - **If the following is true:**
      - **The owner:**
        - Is Borg Empire: **yes**
        - Has Recycle Megastructure 2: **yes**
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_megastructures.8](https://www.stnewhorizons.org/ai/events/STH_megastructures.8.md)
  - **Every Owned Ship:**
    - Remember this as target *"disband_fleet_ship"*
    - **If the following is true:**
      - **The owner:**
        - Is Undine Empire: **no**
        - Is Borg Empire: **no**
        - Starfleet Graphical Culture: **no**
        - Klingon Graphical Culture: **no**
        - Romulan Graphical Culture: **no**
        - Has Recycle Megastructure 1: **yes**
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_megastructures.9](https://www.stnewhorizons.org/ai/events/STH_megastructures.9.md)
  - **Every Owned Ship:**
    - Remember this as target *"disband_fleet_ship"*
    - **If the following is true:**
      - **The owner:**
        - Is Undine Empire: **no**
        - Is Borg Empire: **no**
        - Starfleet Graphical Culture: **no**
        - Klingon Graphical Culture: **no**
        - Romulan Graphical Culture: **no**
        - Has Recycle Megastructure 2: **yes**
    - **Then do:**
      - **The owner:**
        - Trigger event [STH_megastructures.10](https://www.stnewhorizons.org/ai/events/STH_megastructures.10.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_disbanded`

## Triggers (10)

Events this event fires:

- [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.1.md) (`STH_megastructures.1`) - from the event's own effects (not a specific option)
- [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.2.md) (`STH_megastructures.2`) - from the event's own effects (not a specific option)
- [Vessel Retirement](https://www.stnewhorizons.org/ai/events/STH_megastructures.3.md) (`STH_megastructures.3`) - from the event's own effects (not a specific option)
- [Vessel Retirement](https://www.stnewhorizons.org/ai/events/STH_megastructures.4.md) (`STH_megastructures.4`) - from the event's own effects (not a specific option)
- [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.5.md) (`STH_megastructures.5`) - from the event's own effects (not a specific option)
- [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.6.md) (`STH_megastructures.6`) - from the event's own effects (not a specific option)
- [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.7.md) (`STH_megastructures.7`) - from the event's own effects (not a specific option)
- [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.8.md) (`STH_megastructures.8`) - from the event's own effects (not a specific option)
- [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.9.md) (`STH_megastructures.9`) - from the event's own effects (not a specific option)
- [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.10.md) (`STH_megastructures.10`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [`STH_megastructures.30`](https://www.stnewhorizons.org/ai/events/STH_megastructures.30.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_megastructures.30`](https://www.stnewhorizons.org/ai/events/STH_megastructures.30.md) <- **this event**
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.1.md) (`STH_megastructures.1`)
- depth 1: [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.10.md) (`STH_megastructures.10`)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.2.md) (`STH_megastructures.2`)
- depth 1: [Vessel Retirement](https://www.stnewhorizons.org/ai/events/STH_megastructures.3.md) (`STH_megastructures.3`)
- depth 1: [Vessel Retirement](https://www.stnewhorizons.org/ai/events/STH_megastructures.4.md) (`STH_megastructures.4`)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.5.md) (`STH_megastructures.5`)
- depth 1: [Starship Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.6.md) (`STH_megastructures.6`)
- depth 1: [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.7.md) (`STH_megastructures.7`)
- depth 1: [Asset Reclamation](https://www.stnewhorizons.org/ai/events/STH_megastructures.8.md) (`STH_megastructures.8`)
- depth 1: [Vessel Recycling Centre](https://www.stnewhorizons.org/ai/events/STH_megastructures.9.md) (`STH_megastructures.9`)
- depth 2: [`STH_megastructures.31`](https://www.stnewhorizons.org/ai/events/STH_megastructures.31.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
