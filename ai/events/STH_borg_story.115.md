# STH_borg_story.115

- **Type:** Event
- **ID:** `STH_borg_story.115`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.115](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.115)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Fleet flag *"borg_assimilation_fleet_1"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Clear Orders: **yes**
- **If the following is true:**
  - **The star system:**
    - **Any System Planet:**
      - Has Any Warp Inhibitor: **yes**
- **Then do:**
  - **The star system:**
    - **Random System Planet:**
      - **Where:**
        - Has Any Warp Inhibitor: **yes**
      - Remember this as target *"obstacle_planet_target"*
  - **Auto Move To Planet:**
    - **Target:** event_target:obstacle_planet_target
    - Clear Auto Move On Arrival: **no**
  - Trigger event [STH_borg_story.115](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md) after 30 days
- **Otherwise, if:**
  - **The star system:**
    - **None of the following:**
      - **Any System Planet:**
        - Is the same as Target "borg planet target"
- **Then do:**
  - **Auto Move To Planet:**
    - **Target:** event_target:borg_planet_target
    - Clear Auto Move On Arrival: **no**
  - Trigger event [STH_borg_story.115](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md) after 30 days
- **Otherwise:**
  - **Auto Move To Planet:**
    - **Target:** event_target:borg_planet_target
    - Clear Auto Move On Arrival: **no**

## Triggered By (3)

Events that fire this event:

- [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`) - via its own effects (not a specific option)
- [`STH_borg_story.115`](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md) - via its own effects (not a specific option)
- [`STH_borg_story.119`](https://www.stnewhorizons.org/ai/events/STH_borg_story.119.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`STH_borg_story.115`](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)
- depth 7: [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`)
- depth 8: [`STH_borg_story.115`](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
