# Cube Confrontation

- **Type:** Event
- **ID:** `STH_borg_story.121`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.121](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.121)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Cube Confrontation (text key `STH_borg_story.121.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_leaderAssimilation2` ([image](https://www.stnewhorizons.org/pictures/leaderAssimilation2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The \[Root.GetName\] reports that it has encountered a cuboid vessel belonging to the Borg Collective. It appears to have technology and battle capabilities well beyond what one of our ships can handle. The \[Root.GetName\] is retreating back to the fleet, but reports that members of its crew were abducted by the Borg during the encounter.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Remember this as target *"assimilated_leader_owner"*
  - Set variable *"borg_adapted_perc"* = 50
  - Set country flag *"assimilation_cube_has_locutus"*
- **The fleet:**
  - Set Event Locked: **yes**

## Options (1)

1. What could they want with our people?

## Option 1 of 1: What could they want with our people?

Button text key: `STH_borg_story.121.a`

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - **The leader:**
      - Set leader flag *"wolf359_locutus"*
      - Set leader flag *"borg_counterpart"*
      - *@OWNER = true*
      - Unassign leader
      - Gain trait: **Assimilated**
      - Gain trait: **Species Counterpart**
      - Rename to **"Locutus Of Borg"**
      - Transfer ownership to: Target "assimilation cube country"
      - Remember this as target *"last_assimilated_leader"*
    - Set Event Locked: **no**
  - **Target "borgCollective":**
    - Trigger event [STH_borg_story.122](https://www.stnewhorizons.org/ai/events/STH_borg_story.122.md) after 1 days
  - **Target "borg target invasion":**
    - Trigger event [STH_borg.6301](https://www.stnewhorizons.org/ai/events/STH_borg.6301.md) after 1 days
  - **For every country:**
    - **Where:**
      - Country flag *"the_borg_collective"* is set OR Is the same as Target "borg target invasion" OR Is Neighbor Of: Event Target:Borg Target Invasion
    - Trigger event [STH_borg_story.117](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) after 45 days

### Triggers events

- [Leader Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6301.md) (`STH_borg.6301`)
- [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)
- [Locutus Acquired](https://www.stnewhorizons.org/ai/events/STH_borg_story.122.md) (`STH_borg_story.122`)

### Flags set

`borg_counterpart`, `wolf359_locutus`

## Triggers (3)

Events this event fires:

- [Leader Assimilated](https://www.stnewhorizons.org/ai/events/STH_borg.6301.md) (`STH_borg.6301`) - from option 1
- [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`) - from option 1
- [Locutus Acquired](https://www.stnewhorizons.org/ai/events/STH_borg_story.122.md) (`STH_borg_story.122`) - from option 1

## Event Chain

Part of a chain of 24 events linked by triggering. Chain start: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_borg.1022`](https://www.stnewhorizons.org/ai/events/STH_borg.1022.md)
- depth 1: [`STH_borg.1023`](https://www.stnewhorizons.org/ai/events/STH_borg.1023.md)
- depth 2: [Assimilation Target Identified](https://www.stnewhorizons.org/ai/events/STH_borg_story.50.md) (`STH_borg_story.50`)
- depth 3: [`STH_borg_story.51`](https://www.stnewhorizons.org/ai/events/STH_borg_story.51.md)
- depth 4: [Construct Assimilation Cube](https://www.stnewhorizons.org/ai/events/STH_borg_story.52.md) (`STH_borg_story.52`)
- depth 5: [Assimilation Cube Ready](https://www.stnewhorizons.org/ai/events/STH_borg_story.56.md) (`STH_borg_story.56`)
- depth 6: [Invasion Imminent](https://www.stnewhorizons.org/ai/events/STH_borg_story.117.md) (`STH_borg_story.117`)
- depth 7: [Cube Confrontation](https://www.stnewhorizons.org/ai/events/STH_borg_story.121.md) (`STH_borg_story.121`) <- **this event**

## Flags set by this event

`assimilation_cube_has_locutus`, `borg_counterpart`, `wolf359_locutus`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
