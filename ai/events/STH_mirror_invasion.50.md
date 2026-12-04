# STH_mirror_invasion.50

- **Type:** Event
- **ID:** `STH_mirror_invasion.50`
- **Listed in:** [Events > STH_mirror_invasion](https://www.stnewhorizons.org/ai/events/groups/sth-mirror-invasion.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.50](https://www.stnewhorizons.org/events.html?namespace=STH_mirror_invasion&selectedEvent=STH_mirror_invasion.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_mirror_invasion` (faction: mirror, category: misc, 44 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_mirror_invasion_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"mirror_tholian"* is set
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: Target "tholian vanguard"
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Construction Ship
      - Set Fleet Stance: Evasive
      - Set Location: Event Target:InvasionSystem.Starbase
  - **Create a new fleet:**
    - **Effect:**
      - Transfer ownership to: Target "tholian vanguard"
      - **Create a new ship:**
        - Name:
        - Random Existing Design: Science Ship
      - Set Fleet Stance: Evasive
      - Set Location: Event Target:InvasionSystem.Starbase
      - **The owner:**
        - **Create a new leader:**
          - Class: Scientist
          - Sub Type: Survey
          - Name:
          - Species: Owner Species
      - Set Leader: Last Created Leader
- Trigger event [STH_mirror_invasion.51](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.51.md) after 2 days

## Triggered By (1)

Events that fire this event:

- [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.40.md) (`STH_mirror_invasion.40`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_mirror_invasion.51`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.51.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1000.md) (`STH_mirror_invasion.1000`)
- depth 10: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.1.md) (`STH_mirror_invasion.1`)
- depth 11: [Unusual Radiation Surge](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.0.md) (`STH_mirror_invasion.0`)
- depth 12: [Broken Mirror](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.40.md) (`STH_mirror_invasion.40`)
- depth 13: [`STH_mirror_invasion.50`](https://www.stnewhorizons.org/ai/events/STH_mirror_invasion.50.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
