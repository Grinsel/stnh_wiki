# Asteroid Approaching \[pre_ftl_planet.GetName\]

- **Type:** Event
- **ID:** `observation.2`
- **Listed in:** [Events > observation](https://www.stnewhorizons.org/ai/events/groups/observation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2](https://www.stnewhorizons.org/events.html?namespace=observation&selectedEvent=observation.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `observation` (faction: generic, category: misc, 105 events)
- **Title:** Asteroid Approaching \[pre_ftl_planet.GetName\] (text key `observation.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:pre_ftl_planet`
- **Picture:** `GFX_evt_asteroid_approaching_planet` ([image](https://www.stnewhorizons.org/pictures/asteroid_approaching_planet.webp))
- **Source file:** `observation_events.txt`

## Description

The small astrometric lab on our Observation Post orbiting \[pre_ftl_planet.GetName\] has detected a Class-4 asteroid on an incoming trajectory. Unless action is taken, it will impact the \[pre_ftl_planet.GetPlanetHabitat\]'s \[GetRandomCompassDirection\] hemisphere with enough force to cause an extinction level event.

Our mission of passive observation would typically prohibit us from intervening, but many of our scientists have argued for an exception in this case. To do nothing would mean to condemn the \[pre_ftl_country.GetName\] on \[pre_ftl_planet.GetName\] to certain death.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "pre ftl planet.observation outpost":**
  - Set Event Locked: **yes**
- **Create a new country:**
  - Name: NAME Incoming Asteroid
  - Type: Faction
- **The newly created country:**
  - Set country flag *"incoming_asteroid_pre_ftl"*
  - **Create a new fleet:**
    - Name: NAME Asteroid
    - **Effect:**
      - Transfer ownership to: PREV
      - Set fleet flag *"incoming_asteroid_pre_ftl"*
      - **Create a new ship:**
        - Name: NAME Asteroid
        - Design: NAME Asteroid
      - **Set Location:**
        - **Target:** event_target:pre_ftl_planet
        - +75 Distance
        - Angle:
      - **Queue Actions:**
        - Move To: Event Target:Pre Ftl Planet
        - **Effect:**
          - Id: Observation.2.Effect.1
          - **ROOT:**
            - **Randomly choose one of:**
              - **75:**
                - Trigger event [observation.3](https://www.stnewhorizons.org/ai/events/observation.3.md)
              - **25:**
                - **Modifier:**
                  - `factor = 0`
                  - **Target "pre ftl planet":**
                    - **Any one of:**
                      - Has Observation Outpost: **no**
                      - **All of:**
                        - Has Observation Outpost: **yes**
                        - **Observation Outpost Owner:**`[too deeply nested]`
                - **Modifier:**
                  - `factor = 0.1`
                  - Is Xenophobe
                - Trigger event [observation.5](https://www.stnewhorizons.org/ai/events/observation.5.md)
              - **5:**
                - **Modifier:**
                  - `factor = 0`
                  - **Target "pre ftl country":**
                    - **None of these:**
                      - Has Pre Ftl Age: Atomic Age
                      - Has Pre Ftl Age: Early Space Age
                      - Has Pre Ftl Age: Warp-capable Age
                - Trigger event [observation.10](https://www.stnewhorizons.org/ai/events/observation.10.md)
          - **Target "pre ftl planet":**
            - Set planet flag *"impacted_asteroid"* (30 days)
          - Destroy Fleet: This

## Options (1)

1. A difficult situation.

## Option 1 of 1: A difficult situation.

Button text key: `observation.2.a`

## After Effects

Executed after the player has picked an option (whichever it is):

- *We cannot reveal ourselves until these events conclude.*
- *We cannot dismantle our Observation Post until these events conclude.*

## Triggered By (1)

Events that fire this event:

- [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md) - via its own effects (not a specific option)

## Triggers (3)

Events this event fires:

- [`observation.3`](https://www.stnewhorizons.org/ai/events/observation.3.md) - from the event's own effects (not a specific option)
- [Observation Post Destroyed](https://www.stnewhorizons.org/ai/events/observation.5.md) (`observation.5`) - from the event's own effects (not a specific option)
- [Asteroid Diverted](https://www.stnewhorizons.org/ai/events/observation.10.md) (`observation.10`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`observation.0`](https://www.stnewhorizons.org/ai/events/observation.0.md)
- depth 1: [`observation.1`](https://www.stnewhorizons.org/ai/events/observation.1.md)
- depth 1: [Asteroid Approaching \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.2.md) (`observation.2`) <- **this event**
- depth 2: [Asteroid Diverted](https://www.stnewhorizons.org/ai/events/observation.10.md) (`observation.10`)
- depth 2: [`observation.3`](https://www.stnewhorizons.org/ai/events/observation.3.md)
- depth 2: [Observation Post Destroyed](https://www.stnewhorizons.org/ai/events/observation.5.md) (`observation.5`)
- depth 3: [Asteroid Impacts \[pre_ftl_planet.GetName\]](https://www.stnewhorizons.org/ai/events/observation.4.md) (`observation.4`)

## Flags set by this event

`impacted_asteroid`, `incoming_asteroid_pre_ftl`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
