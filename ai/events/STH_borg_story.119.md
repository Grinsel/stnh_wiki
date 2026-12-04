# STH_borg_story.119

- **Type:** Event
- **ID:** `STH_borg_story.119`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.119](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.119)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"assimilation_cube_country"* is set
- FromFrom exists
- **FromFrom:**
  - Fleet flag *"borg_assimilation_fleet_1"* is set
- **FromFromFrom:**
  - **For any owned ship where:**
    - Ship class is **Military Ship**
  - **None of the following:**
    - **For any owned ship where:**
      - Ship class is **Starbase**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **FromFrom:**
  - Trigger event [STH_borg_story.115](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md)
- **If the following is true:**
  - **None of the following:**
    - **The source's source -> The star system:**
      - **Any System Planet:**
        - Is the same as Target "borg planet target"
- **Then do:**
  - **For every country:**
    - **Where:**
      - Country flag *"the_borg_collective"* is set OR Is the same as Target "borg target invasion" OR Is the same as From
    - Trigger event [STH_borg_story.120](https://www.stnewhorizons.org/ai/events/STH_borg_story.120.md) after 1 days

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_space_battle_won`

## Triggers (2)

Events this event fires:

- [`STH_borg_story.115`](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md) - from the event's own effects (not a specific option)
- [Report from \[FromFrom.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.120.md) (`STH_borg_story.120`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)
- depth 7: [\[borg_target_invasion.GetName\] Defense Perimeter Breached](https://www.stnewhorizons.org/ai/events/STH_borg_story.53.md) (`STH_borg_story.53`)
- depth 8: [`STH_borg_story.115`](https://www.stnewhorizons.org/ai/events/STH_borg_story.115.md)
- depth 9: [`STH_borg_story.119`](https://www.stnewhorizons.org/ai/events/STH_borg_story.119.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
