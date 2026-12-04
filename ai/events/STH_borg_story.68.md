# \[borg_planet_target.GetName\] Successfully Defended

- **Type:** Event
- **ID:** `STH_borg_story.68`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.68](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.68)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** \[borg_planet_target.GetName\] Successfully Defended (text key `STH_borg_story.68.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgBattle` ([image](https://www.stnewhorizons.org/pictures/borgBattle.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Victory!

Our ground forces have successfully destroyed the Borg Central Nexus, severing the link to the Collective at a crucial point in its formation. The lost of the Collective's voice resulted in chaos amongst the drones on the planet's surface, allowing our forces to strike whilst they were vulnerable and driving them from our cities. The line has been drawn here and we will not let the Borg push us back.

Today we celebrate, for tomorrow the fight continues.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove global flag *"borg_359_event"*
- Remove global flag *"borg_invasion_ongoing"*
- **Target "borg assimilation fleet 1":**
  - Destroy Fleet: This
- **Target "assimilation cube country":**
  - **Every Owned Army:**
    - Remove Army: **yes**
- **Target "borg planet target":**
  - Transfer control to: Target "borg target invasion"
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - Trigger event [STH_borg_story.69](https://www.stnewhorizons.org/ai/events/STH_borg_story.69.md) after 1 days

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Set country flag *"previous_borg_victim"*
- Set country flag *"defeated_borg"* (5000 days)
- Remove country flag *"failed_to_stop_borg_cube"*
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Is Neighbor Of: Event Target:Borg Target Invasion
      - **None of these:**
        - Is the same as The root scope
        - Is the same as Target "borgCollective"
    - Trigger event [STH_borg_story.70](https://www.stnewhorizons.org/ai/events/STH_borg_story.70.md) after 4 days

### Triggers events

- [Borg Defeated on \[borg_planet_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.70.md) (`STH_borg_story.70`)

### Flags set

`defeated_borg`, `previous_borg_victim`

## Triggers (2)

Events this event fires:

- [Assimilation of \[borg_planet_target.GetName\] Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.69.md) (`STH_borg_story.69`) - from the event's own effects (not a specific option)
- [Borg Defeated on \[borg_planet_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.70.md) (`STH_borg_story.70`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.68.md) (`STH_borg_story.68`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.68.md) (`STH_borg_story.68`) <- **this event**
- depth 1: [Assimilation of \[borg_planet_target.GetName\] Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.69.md) (`STH_borg_story.69`)
- depth 1: [Borg Defeated on \[borg_planet_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.70.md) (`STH_borg_story.70`)
- depth 2: [\[borg_planet_target.GetName\] Successfully Defended](https://www.stnewhorizons.org/ai/events/STH_borg_story.129.md) (`STH_borg_story.129`)

## Flags set by this event

`defeated_borg`, `previous_borg_victim`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
