# STH_united_earth_story.1001

- **Type:** Event
- **ID:** `STH_united_earth_story.1001`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.1001](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** Yes
- **Source file:** `STH_united_earth_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Is a Vulcan story empire
  - **If the following is true:**
    - Target "VSS Seleya" exists
  - **Then do:**
    - **Root:**
      - **The owner:**
        - Trigger event [STH_united_earth_story.102](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.102.md) after 2 days
    - Trigger event [STH_united_earth_story.103](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.103.md) after 2 days
  - **Otherwise:**
    - Trigger event [STH_united_earth_story.105](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.105.md) after 2 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"andorian_empire"* is set
  - **If the following is true:**
    - Target "IGS Kumari" exists
  - **Then do:**
    - **Root:**
      - **The owner:**
        - Trigger event [STH_united_earth_story.100](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.100.md) after 2 days
    - Trigger event [STH_united_earth_story.101](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.101.md) after 2 days
  - **Otherwise:**
    - Trigger event [STH_united_earth_story.104](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.104.md) after 2 days

## Triggers (6)

Events this event fires:

- [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.100.md) (`STH_united_earth_story.100`) - from the event's own effects (not a specific option)
- [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.101.md) (`STH_united_earth_story.101`) - from the event's own effects (not a specific option)
- [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.102.md) (`STH_united_earth_story.102`) - from the event's own effects (not a specific option)
- [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.103.md) (`STH_united_earth_story.103`) - from the event's own effects (not a specific option)
- [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.104.md) (`STH_united_earth_story.104`) - from the event's own effects (not a specific option)
- [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.105.md) (`STH_united_earth_story.105`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_united_earth_story.1001`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.1001.md) <- **this event**
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.100.md) (`STH_united_earth_story.100`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.101.md) (`STH_united_earth_story.101`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.102.md) (`STH_united_earth_story.102`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.103.md) (`STH_united_earth_story.103`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.104.md) (`STH_united_earth_story.104`)
- depth 1: [\[From.GetName\]](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.105.md) (`STH_united_earth_story.105`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
