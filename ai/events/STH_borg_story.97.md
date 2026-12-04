# STH_borg_story.97

- **Type:** Event
- **ID:** `STH_borg_story.97`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.97](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.97)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"sth_first_contact_leader_bonus"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **40:**
      - **Modifier:**
        - `factor = 5`
        - **For any owned leader where:**
          - Leader flag *"sth_first_contact_leader"* is set
          - Is Hero: **yes**
      - Trigger event [STH_borg_story.98](https://www.stnewhorizons.org/ai/events/STH_borg_story.98.md) after 1 days
    - **20:**
      - Trigger event [STH_borg_story.99](https://www.stnewhorizons.org/ai/events/STH_borg_story.99.md) after 1 days
    - **10:**
      - Trigger event [STH_borg_story.100](https://www.stnewhorizons.org/ai/events/STH_borg_story.100.md) after 1 days
    - **10:**
      - Trigger event [STH_borg_story.101](https://www.stnewhorizons.org/ai/events/STH_borg_story.101.md) after 1 days
- **If the following is true:**
  - Country flag *"sth_first_contact_leader_no_bonus"* is set
- **Then do:**
  - **Randomly choose one of:**
    - **10:**
      - **Modifier:**
        - `factor = 5`
        - **For any owned leader where:**
          - Leader flag *"sth_first_contact_leader"* is set
          - Is Hero: **yes**
      - Trigger event [STH_borg_story.98](https://www.stnewhorizons.org/ai/events/STH_borg_story.98.md) after 1 days
    - **40:**
      - Trigger event [STH_borg_story.99](https://www.stnewhorizons.org/ai/events/STH_borg_story.99.md) after 1 days
    - **20:**
      - Trigger event [STH_borg_story.100](https://www.stnewhorizons.org/ai/events/STH_borg_story.100.md) after 1 days
    - **10:**
      - Trigger event [STH_borg_story.101](https://www.stnewhorizons.org/ai/events/STH_borg_story.101.md) after 1 days

## Triggered By (1)

Events that fire this event:

- [The Queen](https://www.stnewhorizons.org/ai/events/STH_borg_story.96.md) (`STH_borg_story.96`) - via option 1 "Fight the Queen."

## Triggers (4)

Events this event fires:

- [Her reign is over](https://www.stnewhorizons.org/ai/events/STH_borg_story.98.md) (`STH_borg_story.98`) - from the event's own effects (not a specific option)
- [Captain and Borg Queen Dead](https://www.stnewhorizons.org/ai/events/STH_borg_story.99.md) (`STH_borg_story.99`) - from the event's own effects (not a specific option)
- [Resistance is Futile](https://www.stnewhorizons.org/ai/events/STH_borg_story.100.md) (`STH_borg_story.100`) - from the event's own effects (not a specific option)
- [A noble sacrifice.](https://www.stnewhorizons.org/ai/events/STH_borg_story.101.md) (`STH_borg_story.101`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [Resistance is Futile](https://www.stnewhorizons.org/ai/events/STH_borg_story.100.md) (`STH_borg_story.100`)
- depth 6: [`STH_borg_story.97`](https://www.stnewhorizons.org/ai/events/STH_borg_story.97.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
