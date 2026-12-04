# Assimilation Cube Ready

- **Type:** Event
- **ID:** `STH_borg_story.56`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.56](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Assimilation Cube Ready (text key `STH_borg_story.56.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgTMPEra` ([image](https://www.stnewhorizons.org/pictures/borgTMPEra.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Cube 100359 has been completed. Activating transwarp sequence. Deploying to target quadrant.

All other vessels will be re-tasked to avoid \[borg_target_invasion.owner_species.GetBorgSpecies\] territory until we are ready for a full-scale invasion.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "borg target invasion":**
  - **Set Closed Borders:**
    - Who: Root
    - Status: **yes**

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

### Effects

- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"the_borg_collective"* is set OR Is the same as Target "borg target invasion" OR Is Neighbor Of: Event Target:Borg Target Invasion
    - **If the following is true:**
      - **Target "borg target invasion":**
        - **Not:** Country flag *"previous_borg_victim"* is set
    - **Then do:**
      - Trigger event [STH_borg_story.116](https://www.stnewhorizons.org/ai/events/STH_borg_story.116.md) after 180 days (random delay up to 20 days)
    - **Otherwise:**
      - Trigger event [STH_borg_story.117](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) after 360 days

### Triggers events

- [Activity Near \[borg_target_invasion.GetName\] Border](https://www.stnewhorizons.org/ai/events/STH_borg_story.116.md) (`STH_borg_story.116`)
- [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)

## Triggered By (1)

Events that fire this event:

- [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`) - via option 1 "Commence Construction."

## Triggers (2)

Events this event fires:

- [Activity Near \[borg_target_invasion.GetName\] Border](https://www.stnewhorizons.org/ai/events/STH_borg_story.116.md) (`STH_borg_story.116`) - from option 1
- [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`) - from option 1

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
