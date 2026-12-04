# Wrong us... shall we not revenge?

- **Type:** Event
- **ID:** `STH_federation_story.1037`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1037](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1037)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Wrong us... shall we not revenge? (text key `STH_federation_story.1037.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_KhitomerConference` ([image](https://www.stnewhorizons.org/pictures/KhitomerConference.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Seeing the leaders of both countries lining up to speak, \[khitomer_conf_leader.GetName \] orders their crew to fan out and search for a potential assassin, the staged murder of the Federation President could bring both countries to a state of war.

To make matters more urgent all communications with \[khitomer_conf_ship.GetName\] have been lost...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"khitomer_conf_ship"*
- **The leader:**
  - Remember this as target *"khitomer_conf_leader"*

## Options (1)

1. We must find the assassin.

## Option 1 of 1: We must find the assassin.

Button text key: `STH_federation_story.1037.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - Leader flag *"rura_penthe_survivor"* is set
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - Is Hero: **yes**
      - Trigger event [STH_federation_story.1038](https://www.stnewhorizons.org/ai/events/STH_federation_story.1038.md)
    - **50:**
      - **Modifier:**
        - `factor = 5`
        - **The leader:**
          - Has Total Skill: at most 2
      - **Modifier:**
        - `factor = 10`
        - **The leader:**
          - +1 Has Total Skill
      - Trigger event [STH_federation_story.1056](https://www.stnewhorizons.org/ai/events/STH_federation_story.1056.md)

### Triggers events

- [Constant as the northern star...](https://www.stnewhorizons.org/ai/events/STH_federation_story.1038.md) (`STH_federation_story.1038`)
- [Stop the Assassins](https://www.stnewhorizons.org/ai/events/STH_federation_story.1056.md) (`STH_federation_story.1056`)

## Triggered By (1)

Events that fire this event:

- [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1035.md) (`STH_federation_story.1035`) - via option 1 "Search the conference hall."

## Triggers (2)

Events this event fires:

- [Constant as the northern star...](https://www.stnewhorizons.org/ai/events/STH_federation_story.1038.md) (`STH_federation_story.1038`) - from option 1
- [Stop the Assassins](https://www.stnewhorizons.org/ai/events/STH_federation_story.1056.md) (`STH_federation_story.1056`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 13.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`)
- depth 6: [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)
- depth 7: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`)
- depth 8: [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md)
- depth 9: [Asassination attempted foiled](https://www.stnewhorizons.org/ai/events/STH_federation_story.1027.md) (`STH_federation_story.1027`)
- depth 10: [`STH_federation_story.1029`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1029.md)
- depth 11: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`)
- depth 12: [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1035.md) (`STH_federation_story.1035`)
- depth 13: [Wrong us... shall we not revenge?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1037.md) (`STH_federation_story.1037`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
