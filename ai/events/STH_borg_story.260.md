# Operation Concluded

- **Type:** Event
- **ID:** `STH_borg_story.260`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.260](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.260)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Operation Concluded (text key `STH_borg_story.260.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgExplosion2` ([image](https://www.stnewhorizons.org/pictures/borg_explosion2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Alert: Target is interfacing with regeneration alcove \[This.alcoveNumber\]. Interlink controls overridden. \[This.GetName\] navigation subcommand accessed. Setting new coordinates. Error. Course intersects Class 5 hazard. Guidance system not responding. \[This.GetName\] destruction imminent.

Priority update: Data received from analysis nodes on \[This.Owner.Capital.GetName\]. Partial assimilation of target technological distinctiveness achieved prior to \[This.GetName\] destruction. New tactical system templates distributed to key nodes.

Cubes will now beam down Terror Drone armies when deploying Heavy Tactical Drone armies during orbital bombardment.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Generate Stored Random Number: **yes**
  - Set variable *"alcoveNumber"* = root.owner.stored_random_number
  - **Modulo Variable:**
    - Which: AlcoveNumber
    - `value = 1000`

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- **The owner:**
  - Set country flag *"assimilated_future_drone_tech"*
- **The fleet:**
  - Set Event Locked: **no**
- Destroy Ship: This

### Flags set

`assimilated_future_drone_tech`

## Triggered By (2)

Events that fire this event:

- [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`) - via option 1 "Inform target: \\"You will be assimilated. Resistance is futile.\\""
- [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`) - via option 1 "Transport additional drones to target location. Subdue target.", option 2 "Triaxilate internal forcefields. Contain target.", option 3 "Isolate target cortical interlink frequency. Override behavior.", option 4 "Increase tetryon particle density. Overload target shield capacity.", option 5 "Shift operational focus to new parameter: Terminate target."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Vessel Intercepted](https://www.stnewhorizons.org/ai/events/STH_borg_story.255.md) (`STH_borg_story.255`)
- depth 1: [Vessel Resisting](https://www.stnewhorizons.org/ai/events/STH_borg_story.256.md) (`STH_borg_story.256`)
- depth 2: [Operation Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.257.md) (`STH_borg_story.257`)
- depth 2: [Target Boarded Our Vessel](https://www.stnewhorizons.org/ai/events/STH_borg_story.258.md) (`STH_borg_story.258`)
- depth 3: [Advanced Drone Attacking](https://www.stnewhorizons.org/ai/events/STH_borg_story.259.md) (`STH_borg_story.259`)
- depth 3: [Operation Concluded](https://www.stnewhorizons.org/ai/events/STH_borg_story.260.md) (`STH_borg_story.260`) <- **this event**

## Flags set by this event

`assimilated_future_drone_tech`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
