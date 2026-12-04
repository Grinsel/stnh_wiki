# STH_borg.9100

- **Type:** Event
- **ID:** `STH_borg.9100`
- **Listed in:** [Events > STH_borg](https://www.stnewhorizons.org/ai/events/groups/sth-borg.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9100](https://www.stnewhorizons.org/events.html?namespace=STH_borg&selectedEvent=STH_borg.9100)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg` (faction: borg, category: misc, 98 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_borg_mechanics_events.txt`

## Trigger Conditions

The event can only fire if:

- Is Borg Empire: OR Country type is **Borg Event** OR Country type is **Borg Cooperative**
- Has Active Tradition: Emergency Plexus Signal
- **Not:** Country flag *"borg_sphere_emergency_cooldown"* is set
- **FromFrom:**
  - Ship size is **Cube** OR Ship size is **Tactical Cube** OR Ship size is **Omega-Cube**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Randomly choose one of:**
  - **66:**
  - **34:**
    - *Log: "borg escape sphere from \[FromFrom.GetName\]"*
    - **Create a new fleet:**
      - **Settings:**
        - Can Upgrade: **yes**
        - Can Change Composition: **yes**
        - Can Change Leader: **yes**
        - Uses Naval Capacity: **yes**
      - **Effect:**
        - Transfer ownership to: Target "borgCollective"
        - **Create a new ship:**
          - Random Existing Design: Sphere
          - Name:
          - Graphical Culture: Borg 01
    - **The newly created fleet:**
      - Remember this as target *"borgSphereTemp"*
      - **Set Location:**
        - **Target:** FromFromFrom
        - +33 Distance
        - Angle:
    - Set country flag *"borg_sphere_emergency_cooldown"* (30 days)
    - Trigger event [STH_borg.9101](https://www.stnewhorizons.org/ai/events/STH_borg.9101.md) after 1 days
    - **From:**
      - Trigger event [STH_borg.9102](https://www.stnewhorizons.org/ai/events/STH_borg.9102.md) after 1 days

## Triggers (2)

Events this event fires:

- [Cube Destruction Emergency Protocol](https://www.stnewhorizons.org/ai/events/STH_borg.9101.md) (`STH_borg.9101`) - from the event's own effects (not a specific option)
- [A Sphere emerges!](https://www.stnewhorizons.org/ai/events/STH_borg.9102.md) (`STH_borg.9102`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [`STH_borg.9100`](https://www.stnewhorizons.org/ai/events/STH_borg.9100.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_borg.9100`](https://www.stnewhorizons.org/ai/events/STH_borg.9100.md) <- **this event**
- depth 1: [Cube Destruction Emergency Protocol](https://www.stnewhorizons.org/ai/events/STH_borg.9101.md) (`STH_borg.9101`)
- depth 1: [A Sphere emerges!](https://www.stnewhorizons.org/ai/events/STH_borg.9102.md) (`STH_borg.9102`)

## Flags set by this event

`borg_sphere_emergency_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
