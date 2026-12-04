# Warp speed achieved

- **Type:** Event
- **ID:** `STH_borg_story.93`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.93](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.93)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Warp speed achieved (text key `STH_borg_story.93.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_phoenix_2` ([image](https://www.stnewhorizons.org/pictures/phoenix_2.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

On the second time of trying, the Phoenix made her jump to warp, taking humanity further and faster than ever before. Once again securing the Phoenix place in history.

The crew prepare to bring the ship out of warp and make the return journey back to Earth.

## Description variant 2 of 2

Cochrane proves why history recorded him so highly with a few adjustments of the warp field and the ancient instruments the Phoenix successfully makes the jump to warp speed. Once again securing their place in history.

The crew prepare to bring the ship out of warp and make the return journey back to Earth.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"first_contact_captain"* is set
- **Then do:**
  - **Pick a random owned leader:**
    - **Where:**
      - Leader flag *"sth_first_contact_leader"* is set
    - +1000 Add Experience

## Options (1)

1. History has been made.

## Option 1 of 1: History has been made.

Button text key: `STH_borg_story.93.a`

### Effects

- Set country flag *"first_contact_phoneix_warp"*
- Remove country flag *"first_contact_phoneix_no_warp"*
- Trigger event [STH_borg_story.95](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md)

### Triggers events

- [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)

### Flags set

`first_contact_phoneix_warp`

## Triggered By (1)

Events that fire this event:

- [Failed to achieve warp speed](https://www.stnewhorizons.org/ai/events/STH_borg_story.92.md) (`STH_borg_story.92`) - via option 1 "Go to warp."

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
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.93.md) (`STH_borg_story.93`) <- **this event**

## Flags set by this event

`first_contact_phoneix_warp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
