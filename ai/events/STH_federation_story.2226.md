# A Voyage In Time

- **Type:** Event
- **ID:** `STH_federation_story.2226`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2226](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2226)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** A Voyage In Time (text key `STH_federation_story.2226.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe3` ([image](https://www.stnewhorizons.org/pictures/whaleProbe3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The inverse slingshot manoeuvre has been completed successfully and the \[Root.GetFleetName\] has returned to the present day with a pair of humpback whales in its cargo bays.

Approaching Earth on a vector opposite to the alien probe, to avoid its interference effect, the ships transporters cycle once again to deposit the whales in the mid-Pacific. The planet awaits a response from the alien vessel.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_story.2226.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 1.5`
        - **The leader:**
          - +2 Has Total Skill
      - **Modifier:**
        - `factor = 2`
        - **The leader:**
          - +3 Has Total Skill
      - **Modifier:**
        - `factor = 3`
        - **The leader:**
          - +4 Has Total Skill
    - **10:**
      - **Modifier:**
        - `factor = 0`
        - **The leader:**
          - +4 Has Total Skill
      - **Modifier:**
        - `factor = 0`
        - **The leader:**
          - +5 Has Total Skill
      - Small Timeline Change: **yes**
    - **10:**
      - **Modifier:**
        - `factor = 0`
        - **The leader:**
          - +5 Has Total Skill
      - Large Timeline Change: **yes**
  - **Target "whale probe fleet":**
    - Trigger event [STH_federation_story.2250](https://www.stnewhorizons.org/ai/events/STH_federation_story.2250.md) after 7 days
  - Set Event Locked: **no**

### Triggers events

- [`STH_federation_story.2250`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2250.md)

## Triggered By (2)

Events that fire this event:

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2224.md) (`STH_federation_story.2224`) - via option 1 "Prepare to go back to the future."
- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2231.md) (`STH_federation_story.2231`) - via option 1 "Prepare to go back to the future."

## Triggers (1)

Events this event fires:

- [`STH_federation_story.2250`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2250.md) - from option 1

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`)
- depth 1: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2221.md) (`STH_federation_story.2221`)
- depth 2: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2222.md) (`STH_federation_story.2222`)
- depth 3: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2223.md) (`STH_federation_story.2223`)
- depth 4: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2224.md) (`STH_federation_story.2224`)
- depth 5: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2226.md) (`STH_federation_story.2226`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
