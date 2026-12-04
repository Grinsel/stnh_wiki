# STH_federation_story.2202

- **Type:** Event
- **ID:** `STH_federation_story.2202`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2202](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2202)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Fleet flag *"whale_probe_fleet"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set OR Is an Earth story empire
  - Remember this as target *"united_federation_of_planets"*
  - Set country flag *"whale_probe_route_issued"* (720 days)
- Clear Fleet Actions: This
- **Queue Actions:**
  - **Find Closest System:**
    - **Trigger:**
      - Id: STH Federation Story.2203.Trigger.1
      - **Any System Planet:**
        - Has Carrier Flag: Sol Earth
    - **Found System:**
      - Move To: THIS
  - **Find Closest Planet:**
    - **Trigger:**
      - Id: STH Federation Story.2202.Trigger.2
      - Has Carrier Flag: Sol Earth
    - **Found Planet:**
      - Orbit Planet: THIS
  - **Effect:**
    - Id: STH Federation Story.2202.Effect.1
    - **ROOT:**
      - Trigger event [STH_federation_story.2209](https://www.stnewhorizons.org/ai/events/STH_federation_story.2209.md)

## Triggered By (2)

Events that fire this event:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`) - via its own effects (not a specific option)
- [`STH_federation_story.2256`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2256.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_federation_story.2209`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2209.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`)
- depth 3: [`STH_federation_story.2202`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2202.md) <- **this event**

## Flags set by this event

`whale_probe_route_issued`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
