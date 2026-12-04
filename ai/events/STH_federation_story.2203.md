# STH_federation_story.2203

- **Type:** Event
- **ID:** `STH_federation_story.2203`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2203](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2203)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Ship class is **Science Ship**
- The source exists
- **The source:**
  - **For any ship in system where:**
    - **The fleet:**
      - Fleet flag *"whale_probe_fleet"* is set
- **The source:**
  - Is the same as Target "whaleProbeSpawnSystem"
- The owner exists
- **The owner:**
  - Country flag *"united_federation_of_planets"* is set OR Is an Earth story empire

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"whaleProbeDiscoveringScienceShip"*
- **If the following is true:**
  - The leader exists
- **Then do:**
  - **The leader:**
    - Remember this as target *"whaleProbeDiscoveringScienceShipLeader"*
- **The owner:**
  - Trigger event [STH_federation_story.2204](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_entering_system_fleet`

## Triggers (1)

Events this event fires:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`)
- depth 3: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`)
- depth 4: [`STH_federation_story.2203`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2203.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
