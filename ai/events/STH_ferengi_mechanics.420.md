# STH_ferengi_mechanics.420

- **Type:** Event
- **ID:** `STH_ferengi_mechanics.420`
- **Listed in:** [Events > STH_ferengi_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.420](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_mechanics&selectedEvent=STH_ferengi_mechanics.420)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_ferengi_mechanics` (faction: ferengi, category: misc, 27 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_ferengi_mechanics.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is In Combat: **yes**
- **Then do:**
  - Trigger event [STH_ferengi_mechanics.420](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.420.md) after 30 days
- **Otherwise:**
  - **Queue Actions:**
    - **Find Random System:**
      - **Trigger:**
        - Id: STH Ferengi Mechanics.420.Trigger.1
        - **Distance:**
          - Source: Event Target:FerengiPrivateerTargetPlanet
          - Max Distance: at most 100
          - Min Distance: at least 20
      - **Found System:**
        - Move To: THIS
    - **Effect:**
      - Id: STH Ferengi Mechanics.420.Effect.1
      - Delete Fleet: This

## Triggered By (3)

Events that fire this event:

- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.410.md) (`STH_ferengi_mechanics.410`) - via option 1 "Excellent."
- [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.411.md) (`STH_ferengi_mechanics.411`) - via option 1 "Excellent."
- [`STH_ferengi_mechanics.420`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.420.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_ferengi_mechanics.420`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.420.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 22 events linked by triggering. Chain start: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.300.md) (`STH_ferengi_mechanics.300`)
- depth 1: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.2.md) (`STH_ferengi_mechanics.2`)
- depth 2: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.400.md) (`STH_ferengi_mechanics.400`)
- depth 3: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.401.md) (`STH_ferengi_mechanics.401`)
- depth 4: [Ferengi Commerce Authority](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.410.md) (`STH_ferengi_mechanics.410`)
- depth 5: [`STH_ferengi_mechanics.420`](https://www.stnewhorizons.org/ai/events/STH_ferengi_mechanics.420.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
