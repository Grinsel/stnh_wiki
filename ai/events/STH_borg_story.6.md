# STH_borg_story.6

- **Type:** Event
- **ID:** `STH_borg_story.6`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.6](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_borg_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: BorgRebelPlanet
  - Set variable *"base_rebel_strength"* = root.base_rebel_strength
  - **Repeat while:**
    - Count: Base Rebel Strength
    - **Create a new army:**
      - Owner: Event Target:BorgRebelCountry
      - Species: Owner Species
      - Type: Rebel Slave Company
  - **Every Owned Pop Group:**
    - **The planet:**
      - **Create a new army:**
        - Owner: Event Target:BorgRebelCountry
        - Species: Owner Species
        - Type: Rebel Slave Company
  - **The planet:**
    - Remove planet flag *"borgRebelPlanet"*

## Triggered By (3)

Events that fire this event:

- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.2.md) (`STH_borg_story.2`) - via its own effects (not a specific option)
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) (`STH_borg_story.3`) - via its own effects (not a specific option)
- [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.4.md) (`STH_borg_story.4`) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1000.md) (`STH_borg_story.1000`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1000.md) (`STH_borg_story.1000`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.2.md) (`STH_borg_story.2`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.3.md) (`STH_borg_story.3`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.4.md) (`STH_borg_story.4`)
- depth 1: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.5.md) (`STH_borg_story.5`)
- depth 2: [`STH_borg_story.6`](https://www.stnewhorizons.org/ai/events/STH_borg_story.6.md) <- **this event**
- depth 2: [Imperfect Thinking](https://www.stnewhorizons.org/ai/events/STH_borg_story.1.md) (`STH_borg_story.1`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
