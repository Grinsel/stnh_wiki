# STH_federation_story.3019

- **Type:** Event
- **ID:** `STH_federation_story.3019`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3019](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3019)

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
  - Set country flag *"vger_creator_country"*
- **Queue Actions:**
  - **Find Closest System:**
    - **Trigger:**
      - Id: STH Federation Story.3019.Trigger.1
      - **Any System Planet:**
        - Has Carrier Flag: Sol Earth
    - **Found System:**
      - Move To: THIS
  - **Find Closest Planet:**
    - **Trigger:**
      - Id: STH Federation Story.3019.Trigger.2
      - Has Carrier Flag: Sol Earth
    - **Found Planet:**
      - Orbit Planet: THIS
  - **Effect:**
    - Id: STH Federation Story.3019.Effect.1
    - Set Fleet Bombardment Stance: Use Stone of Gol

## Triggered By (3)

Events that fire this event:

- [V'Ger becomes hostile](https://www.stnewhorizons.org/ai/events/STH_federation_story.3012.md) (`STH_federation_story.3012`) - via its own effects (not a specific option)
- [V'Ger turns hostile!](https://www.stnewhorizons.org/ai/events/STH_federation_story.3016.md) (`STH_federation_story.3016`) - via its own effects (not a specific option)
- [V'Ger becomes hostile](https://www.stnewhorizons.org/ai/events/STH_federation_story.3018.md) (`STH_federation_story.3018`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md)
- depth 2: [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`)
- depth 3: [`STH_federation_story.3003`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3003.md)
- depth 4: [`STH_federation_story.3005`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3005.md)
- depth 5: [We have rendezvoused with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3007.md) (`STH_federation_story.3007`)
- depth 6: [Docked with V'Ger](https://www.stnewhorizons.org/ai/events/STH_federation_story.3008.md) (`STH_federation_story.3008`)
- depth 7: [V'Ger becomes hostile](https://www.stnewhorizons.org/ai/events/STH_federation_story.3018.md) (`STH_federation_story.3018`)
- depth 8: [`STH_federation_story.3019`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3019.md) <- **this event**

## Flags set by this event

`vger_creator_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
