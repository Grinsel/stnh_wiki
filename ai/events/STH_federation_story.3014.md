# STH_federation_story.3014

- **Type:** Event
- **ID:** `STH_federation_story.3014`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3014](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3014)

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
    - Country flag *"united_federation_of_planets"* is set OR Is an Earth story empire OR Country flag *"confederacy_of_earth"* is set
  - Remember this as target *"united_federation_of_planets"*
- **The owner:**
  - **Set Faction Hostility:**
    - Become hostile towards no
  - Set country flag *"vger_probe_resolved"*
- **Queue Actions:**
  - **Find Closest System:**
    - **Found System:**
      - Move To: THIS
  - **Effect:**
    - Id: STH Federation Story.3014.Effect.2
    - **ROOT:**
      - Delete Fleet: This
      - **The owner:**
        - Destroy country: yes
  - **Effect:**
    - Id: STH Federation Story.3014.Effect.3
    - **Pick a random country:**
      - **Where:**
        - Country flag *"united_federation_of_planets"* is set
      - Trigger event [STH_federation_story.3015](https://www.stnewhorizons.org/ai/events/STH_federation_story.3015.md)
    - **Pick a random country:**
      - **Where:**
        - Country flag *"confederacy_of_earth"* is set
      - Trigger event [STH_federation_story.3015](https://www.stnewhorizons.org/ai/events/STH_federation_story.3015.md)

## Triggered By (1)

Events that fire this event:

- [V'Ger departs the Sol System](https://www.stnewhorizons.org/ai/events/STH_federation_story.3013.md) (`STH_federation_story.3013`) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [V'Ger departs sensor range.](https://www.stnewhorizons.org/ai/events/STH_federation_story.3015.md) (`STH_federation_story.3015`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md)
- depth 2: [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`)
- depth 3: [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md)
- depth 4: [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md)
- depth 5: [We have rendezvoused with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) (`STH_federation_story.3007`)
- depth 6: [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`)
- depth 7: [Into the belly of the beast](https://www.stnewhorizons.org/ai/events/STH_federation_story.3010.md) (`STH_federation_story.3010`)
- depth 8: [The avatar of V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3011.md) (`STH_federation_story.3011`)
- depth 9: [V'Ger departs the Sol System](https://www.stnewhorizons.org/ai/events/STH_federation_story.3013.md) (`STH_federation_story.3013`)
- depth 10: [`STH_federation_story.3014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3014.md) <- **this event**

## Flags set by this event

`vger_probe_resolved`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
