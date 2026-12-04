# A Voyage In Time

- **Type:** Event
- **ID:** `STH_federation_story.2230`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2230](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2230)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** A Voyage In Time (text key `STH_federation_story.2230.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe5` ([image](https://www.stnewhorizons.org/pictures/whaleProbe5.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

A landing party from the \[Root.GetFleetName\] have successfully arrived on the shores of Eastern Greenland. Intelligence gleaned from orbit suggests that a number of humpback whales are traversing the coastline here, though a Norwegian whaling vessel has been spotted in the area lending some urgency to the mission.

Captain \[Root.Leader.GetName\] must weigh \[Root.Leader.GetHerHis\] options though, as two acquisition plans have been proposed by the xenobiology team aboard. The first would involve transporting two humpbacks from the group immediately, while the second would attempt to beam them up after the whaling vessel has left the area.

Given their substantial size, both attempts would require the use of pattern boosters placed by a team on the surface.

## Options (2)

1. Transport immediately.
2. Transport after the whaling vessel has departed.

## Option 1 of 2: Transport immediately.

Button text key: `STH_federation_story.2230.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 1.5`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 6`
        - **The leader:**
          - +4 Has Total Skill
      - Trigger event [STH_federation_story.2231](https://www.stnewhorizons.org/ai/events/STH_federation_story.2231.md)
    - **15:**
      - **Modifier:**
        - `factor = 0`
        - **The leader:**
          - +5 Has Total Skill
      - Trigger event [STH_federation_story.2232](https://www.stnewhorizons.org/ai/events/STH_federation_story.2232.md)

### Triggers events

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2231.md) (`STH_federation_story.2231`)
- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2232.md) (`STH_federation_story.2232`)

## Option 2 of 2: Transport after the whaling vessel has departed.

Button text key: `STH_federation_story.2230.b`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_federation_story.2231](https://www.stnewhorizons.org/ai/events/STH_federation_story.2231.md)
    - **10:**
      - **Modifier:**
        - `factor = 0`
        - **The leader:**
          - +5 Has Total Skill
      - Trigger event [STH_federation_story.2232](https://www.stnewhorizons.org/ai/events/STH_federation_story.2232.md)

### Triggers events

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2231.md) (`STH_federation_story.2231`)
- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2232.md) (`STH_federation_story.2232`)

## Triggered By (1)

Events that fire this event:

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2222.md) (`STH_federation_story.2222`) - via option 2 "Set a course for Greenland."

## Triggers (2)

Events this event fires:

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2231.md) (`STH_federation_story.2231`) - from option 1, option 2
- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2232.md) (`STH_federation_story.2232`) - from option 1, option 2

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`)
- depth 1: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2221.md) (`STH_federation_story.2221`)
- depth 2: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2222.md) (`STH_federation_story.2222`)
- depth 3: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2230.md) (`STH_federation_story.2230`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
