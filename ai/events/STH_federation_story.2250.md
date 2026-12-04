# STH_federation_story.2250

- **Type:** Event
- **ID:** `STH_federation_story.2250`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2250](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2250)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set OR Is an Earth story empire
  - Remember this as target *"united_federation_of_planets"*
  - Trigger event [STH_federation_story.2251](https://www.stnewhorizons.org/ai/events/STH_federation_story.2251.md)
- **The owner:**
  - **Set Faction Hostility:**
    - Become hostile towards no
  - Set country flag *"whale_probe_resolved"*
- **Queue Actions:**
  - **Find Closest System:**
    - **Found System:**
      - Move To: THIS
  - **Effect:**
    - Id: STH Federation Story.2252.Effect.2
    - **ROOT:**
      - Delete Fleet: This
      - **The owner:**
        - Destroy country: yes
  - **Effect:**
    - Id: STH Federation Story.2252.Effect.3
    - **Target "united federation of planets":**
      - Trigger event [STH_federation_story.2252](https://www.stnewhorizons.org/ai/events/STH_federation_story.2252.md)

## Triggered By (1)

Events that fire this event:

- [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2226.md) (`STH_federation_story.2226`) - via option 1 "Understood."

## Triggers (2)

Events this event fires:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2251.md) (`STH_federation_story.2251`) - from the event's own effects (not a specific option)
- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2252.md) (`STH_federation_story.2252`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2220.md) (`STH_federation_story.2220`)
- depth 1: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2221.md) (`STH_federation_story.2221`)
- depth 2: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2222.md) (`STH_federation_story.2222`)
- depth 3: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2223.md) (`STH_federation_story.2223`)
- depth 4: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2224.md) (`STH_federation_story.2224`)
- depth 5: [A Voyage In Time](https://www.stnewhorizons.org/ai/events/STH_federation_story.2226.md) (`STH_federation_story.2226`)
- depth 6: [`STH_federation_story.2250`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2250.md) <- **this event**

## Flags set by this event

`whale_probe_resolved`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
