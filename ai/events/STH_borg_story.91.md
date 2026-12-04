# Warp speed achieved

- **Type:** Event
- **ID:** `STH_borg_story.91`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.91](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.91)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Warp speed achieved (text key `STH_borg_story.91.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_phoenix_1` ([image](https://www.stnewhorizons.org/pictures/phoenix_1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Just as the warp field was about to destabilize the Commander was able to put his skills to use and stabilize the field and allow the Phoenix to break the warp barrier and complete her historic journey.

The crew bring the ship to a stop and prepare to return to Earth.

## Description variant 2 of 2

Just as history recorded the Phoenix made her jump to warp, taking humanity further and faster than ever before. Once again securing the Phoenix place in history.

The crew prepare to bring the ship out of warp and make the return journey back to Earth.

## Options (1)

1. Return to Earth.

## Option 1 of 1: Return to Earth.

Button text key: `STH_borg_story.91.a`

### Effects

- Set country flag *"first_contact_phoneix_warp"*
- Trigger event [STH_borg_story.95](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md)

### Triggers events

- [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)

### Flags set

`first_contact_phoneix_warp`

## Triggered By (1)

Events that fire this event:

- [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`) - via option 1 "Warp speed.", option 2 "Go to warp."

## Triggers (1)

Events this event fires:

- [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`) <- **this event**

## Flags set by this event

`first_contact_phoneix_warp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
