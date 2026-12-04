# STH_dominion_story.375

- **Type:** Event
- **ID:** `STH_dominion_story.375`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.375](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.375)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_dominion_story_events.txt`

## Trigger Conditions

The event can only fire if:

- Global flag *"sth_dominion_war_in_progress"* is set
- FROM exists
- **FROM:**
  - Country flag *"cardassian_union"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Starbase:**
  - Set Starbase Flag: Former Cardassian Union Station
- **The star system:**
  - Set star flag *"former_cardassian_union_system"*
- *Log: "\[THIS.GetName\] - transfered from \[FROM.GetName\]"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_starbase_transfer`

## Flags set by this event

`former_cardassian_union_station`, `former_cardassian_union_system`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
