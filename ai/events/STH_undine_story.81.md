# New Assimilation Target

- **Type:** Event
- **ID:** `STH_undine_story.81`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.81](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.81)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** none in the event data; the wiki's event list names it after the localisation key `STH_undine_story.81.name`
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Source file:** `STH_undine_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "borg fluidic invasion country":**
  - Set variable *"cube_power_level"* = 0
- **Target "borg fluidic target invasion":**
  - Trigger event [STH_undine_story.82](https://www.stnewhorizons.org/ai/events/STH_undine_story.82.md) after 1 days
- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **no**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
  - Name: Fluidic Invasion Cube
  - **Effect:**
    - **Create a new ship:**
      - Name: 804572
      - Design: NAME Fluidic Borg Cube
      - Graphical Culture: Borg 01
      - Upgradable: **no**
    - **The newly created ship:**
      - Apply modifier **"Fluidic Invasion Cube"**
      - Set ship flag *"borg_fluidic_invasion_ship"*
    - **Set Location:**
      - **Target:** event_target:borg_fluidic_invasion_destination
      - +100 Distance
      - +100 Angle
    - Set fleet flag *"borg_fluidic_fleet_1"*
    - Remember this globally as target *"borg_fluidic_fleet_1"*
    - Trigger event [STH_undine_story.83](https://www.stnewhorizons.org/ai/events/STH_undine_story.83.md)
    - Transfer ownership to: Target "borg fluidic invasion country"
- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **no**
    - Is Boss: **no**
    - Can Upgrade: **no**
    - Can Disband: **no**
    - Can Change Composition: **no**
    - Can Change Leader: **no**
    - Uses Naval Capacity: **no**
  - Name: Fluidic Invasion Fleet
  - **Effect:**
    - **Create a new ship:**
      - Name:
      - Design: Rogue Drone Ship
      - Graphical Culture: Borg 01
      - Upgradable: **no**
    - **Create a new ship:**
      - Name:
      - Design: Rogue Drone Ship
      - Graphical Culture: Borg 01
      - Upgradable: **no**
    - **Set Location:**
      - **Target:** event_target:borg_fluidic_invasion_destination
      - +100 Distance
      - +100 Angle
    - Remember this globally as target *"borg_fluidic_fleet_2"*
    - Trigger event [STH_undine_story.83](https://www.stnewhorizons.org/ai/events/STH_undine_story.83.md)
    - Transfer ownership to: Target "borg fluidic invasion country"

## Triggered By (1)

Events that fire this event:

- [`STH_undine_story.80`](https://www.stnewhorizons.org/ai/events/STH_undine_story.80.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Invasion Fleet Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.82.md) (`STH_undine_story.82`) - from the event's own effects (not a specific option)
- [`STH_undine_story.83`](https://www.stnewhorizons.org/ai/events/STH_undine_story.83.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Strange readings detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.999.md) (`STH_undine_story.999`)
- depth 1: [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.50.md) (`STH_undine_story.50`)
- depth 2: [`STH_undine_story.80`](https://www.stnewhorizons.org/ai/events/STH_undine_story.80.md)
- depth 3: [New Assimilation Target](https://www.stnewhorizons.org/ai/events/STH_undine_story.81.md) (`STH_undine_story.81`) <- **this event**
- depth 4: [Invasion Fleet Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.82.md) (`STH_undine_story.82`)
- depth 4: [`STH_undine_story.83`](https://www.stnewhorizons.org/ai/events/STH_undine_story.83.md)
- depth 3: [Fluidic Rift Detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.3001.md) (`STH_undine_story.3001`)
- depth 5: [`STH_undine_story.84`](https://www.stnewhorizons.org/ai/events/STH_undine_story.84.md)

## Flags set by this event

`borg_fluidic_fleet_1`, `borg_fluidic_invasion_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
