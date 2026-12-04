# First Contact Failed

- **Type:** Event
- **ID:** `STH_borg_story.106`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.106](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.106)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** First Contact Failed (text key `STH_borg_story.106.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The Vulcans detected the journey of the Phoenix and as they had done in the un-altered timeline they came to investigate, but they did not find humanity waiting for them. Instead an assimilated 24th Century ship lie in weight, the conflict was over quickly and the Borg had access to the T'Plana-Hath's records and security codes. An event that forever changed the formation of the United Federation of Planets and set in motion a new timeline..

## Options (1)

1. History has been re-written.

## Option 1 of 1: History has been re-written.

Button text key: `STH_borg_story.106.a`

### Effects

- Set country flag *"first_contact_ok"*
- Trigger event [STH_borg_story.113](https://www.stnewhorizons.org/ai/events/STH_borg_story.113.md) after 2 days

### Triggers events

- [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.113.md) (`STH_borg_story.113`)

### Flags set

`first_contact_ok`

## Triggered By (1)

Events that fire this event:

- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.113.md) (`STH_borg_story.113`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.106.md) (`STH_borg_story.106`) <- **this event**

## Flags set by this event

`first_contact_ok`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
