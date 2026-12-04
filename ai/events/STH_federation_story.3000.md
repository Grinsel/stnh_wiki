# STH_federation_story.3000

- **Type:** Event
- **ID:** `STH_federation_story.3000`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3000](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.3000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_federation_story_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"vger_probe_crisis_triggered"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set OR Country flag *"confederacy_of_earth"* is set
  - **For any owned planet where:**
    - **The planet:**
      - Has Carrier Flag: Sol Earth
  - **None of these:**
    - Country flag *"whale_probe_crisis"* is set
    - Country flag *"wrath_of_khan_era_crisis_ongoing"* is set
  - **Any System:**
    - **Any System Planet:**
      - The owner exists
      - **The owner:**
        - Is the same as The root scope
    - **Distance:**
      - Source: Root.Capital Scope.Solar System
      - Min Distance: at least 25
      - Max Distance: at most 500
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_federation_story.3001](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) after 10 days
    - Set country flag *"vger_probe_crisis_triggered"*
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Trigger event [STH_federation_story.3000](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md) after 360 days

## Triggered By (2)

Events that fire this event:

- [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md) - via its own effects (not a specific option)
- [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md) - from the event's own effects (not a specific option)
- [Mysterious Vessel Detected](https://www.stnewhorizons.org/ai/events/STH_federation_story.3001.md) (`STH_federation_story.3001`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.3000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.3000.md) <- **this event**

## Flags set by this event

`vger_probe_crisis_triggered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
