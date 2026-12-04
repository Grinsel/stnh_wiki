# STH_espionage_mechanic.160

- **Type:** Event
- **ID:** `STH_espionage_mechanic.160`
- **Listed in:** [Events > STH_espionage_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-espionage-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.160](https://www.stnewhorizons.org/events.html?namespace=STH_espionage_mechanic&selectedEvent=STH_espionage_mechanic.160)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage_mechanic` (faction: generic, category: misc, 61 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_espionage_mechanic.txt`

## Trigger Conditions

The event can only fire if:

- **FROMFROM:**
  - The leader exists
  - **The leader:**
    - Leader flag *"undine_infiltrator_for:@FromFromFrom.Owner"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source -> The owner:**
  - Remember this as target *"und_friendlyCountry"*
- **The source's source:**
  - Remember this as target *"und_friendlyFleet"*
- **The source (3rd level) -> The owner:**
  - Remember this as target *"und_enemyCountry"*
- **The source (3rd level):**
  - Remember this as target *"und_enemyFleet"*
- **Randomly choose one of:**
  - **40:**
    - Trigger event [STH_espionage_mechanic.161](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.161.md)
    - **FROM:**
      - Trigger event [STH_espionage_mechanic.162](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.162.md)
  - **30:**
    - Trigger event [STH_espionage_mechanic.163](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.163.md)
    - **FROM:**
      - Trigger event [STH_espionage_mechanic.164](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.164.md)
  - **30:**
    - **FROM:**
      - Trigger event [STH_espionage_mechanic.165](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.165.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_battle`

## Triggers (5)

Events this event fires:

- [Missing \[Root.GetCaptainTitle\]](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.161.md) (`STH_espionage_mechanic.161`) - from the event's own effects (not a specific option)
- [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.162.md) (`STH_espionage_mechanic.162`) - from the event's own effects (not a specific option)
- [Ships Damaged prior to Combat](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.163.md) (`STH_espionage_mechanic.163`) - from the event's own effects (not a specific option)
- [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.164.md) (`STH_espionage_mechanic.164`) - from the event's own effects (not a specific option)
- [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.165.md) (`STH_espionage_mechanic.165`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_espionage_mechanic.160`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.160.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_espionage_mechanic.160`](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.160.md) <- **this event**
- depth 1: [Missing \[Root.GetCaptainTitle\]](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.161.md) (`STH_espionage_mechanic.161`)
- depth 1: [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.162.md) (`STH_espionage_mechanic.162`)
- depth 1: [Ships Damaged prior to Combat](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.163.md) (`STH_espionage_mechanic.163`)
- depth 1: [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.164.md) (`STH_espionage_mechanic.164`)
- depth 1: [Infiltration Successful](https://www.stnewhorizons.org/ai/events/STH_espionage_mechanic.165.md) (`STH_espionage_mechanic.165`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
