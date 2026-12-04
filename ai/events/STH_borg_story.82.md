# The Borg advance

- **Type:** Event
- **ID:** `STH_borg_story.82`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.82](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.82)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** The Borg advance (text key `STH_borg_story.82.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_deflector_attack` ([image](https://www.stnewhorizons.org/pictures/deflector.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Back on the ship, the situation continues to be dire. The Borg advance has continued unrelented, but now they have stopped and appear to be focusing on constructing a device on the ships main deflector. It appears they are constructing an Interplexing beacon in an effort to contact the Borg in this century to complete the assimilation of Earth and the surrounding territories.

## Options (1)

1. Time for a space walk.

## Option 1 of 1: Time for a space walk.

Button text key: `STH_borg_story.82.a`

### Effects

- Set country flag *"first_contact_confront"*
- Trigger event [STH_borg_story.83](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) after 1 days

### Triggers events

- [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`)

### Flags set

`first_contact_confront`

## Triggered By (2)

Events that fire this event:

- [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) (`STH_borg_story.80`) - via option 2 "Fall back!"
- [This is no time to argue about time](https://www.stnewhorizons.org/ai/events/STH_borg_story.81.md) (`STH_borg_story.81`) - via option 1 "Reveal the truth.", option 2 "Maintain the cover story.", option 3 "Reveal the truth.", option 4 "Maintain the cover story."

## Triggers (1)

Events this event fires:

- [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 11.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [This far, no further!](https://www.stnewhorizons.org/ai/events/STH_borg_story.95.md) (`STH_borg_story.95`)
- depth 6: [Warp speed achieved](https://www.stnewhorizons.org/ai/events/STH_borg_story.91.md) (`STH_borg_story.91`)
- depth 7: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.90.md) (`STH_borg_story.90`)
- depth 8: [The flight of the Phoenix](https://www.stnewhorizons.org/ai/events/STH_borg_story.89.md) (`STH_borg_story.89`)
- depth 9: [The Interplexing Beacon destroyed](https://www.stnewhorizons.org/ai/events/STH_borg_story.84.md) (`STH_borg_story.84`)
- depth 10: [The outer hull](https://www.stnewhorizons.org/ai/events/STH_borg_story.83.md) (`STH_borg_story.83`)
- depth 11: [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`) <- **this event**

## Flags set by this event

`first_contact_confront`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
