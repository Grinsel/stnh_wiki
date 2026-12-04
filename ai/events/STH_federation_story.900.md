# STH_federation_story.900

- **Type:** Event
- **ID:** `STH_federation_story.900`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.900](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.900)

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

- Country flag *"united_federation_of_planets"* is set
- Is Tng Era: **no**
- Years passed: at least 130
- Is player-controlled
- Are Story Events Allowed: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"wrath_of_khan_0"*
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
  - **For any owned planet where:**
    - Has Carrier Flag: Genesis Planet
  - Country flag *"khan_alive"* is set
  - **Any one of:**
    - Country flag *"STH_space_seed_BotanyBay"* is set
    - Country flag *"STH_space_seed_Lyman"* is set
    - Country flag *"STH_space_seed_Bartlet"* is set
    - Country flag *"STH_space_seed_Marbury"* is set
    - Country flag *"STH_space_seed_McGarry"* is set
    - Country flag *"STH_space_seed_Ziegler"* is set
- **Then do:**
  - Trigger event [STH_federation_story.901](https://www.stnewhorizons.org/ai/events/STH_federation_story.901.md) after 40 days
  - Set country flag *"wrath_of_khan_1"*
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
  - **None of the following:**
    - **For any owned planet where:**
      - Has Carrier Flag: Genesis Planet
  - Country flag *"khan_alive"* is set
  - **Any one of:**
    - Country flag *"STH_space_seed_BotanyBay"* is set
    - Country flag *"STH_space_seed_Lyman"* is set
    - Country flag *"STH_space_seed_Bartlet"* is set
    - Country flag *"STH_space_seed_Marbury"* is set
    - Country flag *"STH_space_seed_McGarry"* is set
    - Country flag *"STH_space_seed_Ziegler"* is set
- **Then do:**
  - Trigger event [STH_federation_story.902](https://www.stnewhorizons.org/ai/events/STH_federation_story.902.md) after 40 days
  - Set country flag *"wrath_of_khan_2"*
- **If the following is true:**
  - Country flag *"united_federation_of_planets"* is set
  - **None of these:**
    - Country flag *"STH_space_seed_BotanyBay"* is set
    - Country flag *"STH_space_seed_Lyman"* is set
    - Country flag *"STH_space_seed_Bartlet"* is set
    - Country flag *"STH_space_seed_Marbury"* is set
    - Country flag *"STH_space_seed_McGarry"* is set
    - Country flag *"STH_space_seed_Ziegler"* is set
- **Then do:**
  - Trigger event [STH_federation_story.905](https://www.stnewhorizons.org/ai/events/STH_federation_story.905.md) after 2 days
  - Set country flag *"wrath_of_khan_5"*
- **Otherwise:**
  - Trigger event [STH_federation_story.905](https://www.stnewhorizons.org/ai/events/STH_federation_story.905.md) after 2 days
  - Set country flag *"wrath_of_khan_5b"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Triggers (3)

Events this event fires:

- [The Genesis Project](https://www.stnewhorizons.org/ai/events/STH_federation_story.901.md) (`STH_federation_story.901`) - from the event's own effects (not a specific option)
- [The Genesis Project](https://www.stnewhorizons.org/ai/events/STH_federation_story.902.md) (`STH_federation_story.902`) - from the event's own effects (not a specific option)
- [SOS Call Received](https://www.stnewhorizons.org/ai/events/STH_federation_story.905.md) (`STH_federation_story.905`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.900`](https://www.stnewhorizons.org/ai/events/STH_federation_story.900.md) <- **this event**
- depth 1: [The Genesis Project](https://www.stnewhorizons.org/ai/events/STH_federation_story.901.md) (`STH_federation_story.901`)
- depth 1: [The Genesis Project](https://www.stnewhorizons.org/ai/events/STH_federation_story.902.md) (`STH_federation_story.902`)
- depth 1: [SOS Call Received](https://www.stnewhorizons.org/ai/events/STH_federation_story.905.md) (`STH_federation_story.905`)

## Flags set by this event

`wrath_of_khan_0`, `wrath_of_khan_1`, `wrath_of_khan_2`, `wrath_of_khan_5`, `wrath_of_khan_5b`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
