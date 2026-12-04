# A new history

- **Type:** Event
- **ID:** `STH_borg_story.108`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.108](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.108)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** A new history (text key `STH_borg_story.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

The events of First Contact never came to pass, the Borg ensured that the Phoenix's flight remained undetected and with control over a 24th Century starship, Vulcan and Earth never stood a chance of meeting and humanity's future would never play out as it should. The remaining crew on Earth continued to resist the Borg stalling their progress at every opportunity, eventually managed to sacrifice themselves to destroy their former ship to stop the Borg advancing further into the Alpha Quadrant and using advanced weapons against the Vulcan's, Andorians and the other powers of the time. Eventually a Coalition of Planets was formed and many humans were rescued from Earth and accepted into this new Coalition that kept the Borg pinned into the Sol system.

## Options (1)

1. History has been re-written.

## Option 1 of 1: History has been re-written.

Button text key: `STH_borg_story.108.a`

### Effects

- Set country flag *"first_contact_ok"*
- Trigger event [STH_borg_story.112](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) after 2 days

### Triggers events

- [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)

### Flags set

`first_contact_ok`

## Triggered By (1)

Events that fire this event:

- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [A new history](https://www.stnewhorizons.org/ai/events/STH_borg_story.108.md) (`STH_borg_story.108`) <- **this event**

## Flags set by this event

`first_contact_ok`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
