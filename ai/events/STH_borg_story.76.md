# Bozeman, Montana

- **Type:** Event
- **ID:** `STH_borg_story.76`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.76](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.76)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Bozeman, Montana (text key `STH_borg_story.76.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_first_contact_1` ([image](https://www.stnewhorizons.org/pictures/first_contact_1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Beaming down to the small settlement that was the target of the Borg attack, the signs of devastation are unmissable, as the away team makes their way carefully to the missle silo that was the home of the legendary warp ship known as The Phoenix they check that none of the casualties are Zefram Cochrane the inventor of Warp travel on Earth, which would change the fate of the planet forever.

On arriving at the silo, it is clear that whilst the damage to the Phoenix would require some effort to fix, she would still fly. Looking around at the bodies, it was clear that none of them belonged to Dr Cochrane.

## Options (1)

1. Zefram Cochrane is alive.

## Option 1 of 1: Zefram Cochrane is alive.

Button text key: `STH_borg_story.76.a`

### Effects

- Set country flag *"first_contact_cochrane_alive"*
- Trigger event [STH_borg_story.78](https://www.stnewhorizons.org/ai/events/STH_borg_story.78.md) after 1 days

### Triggers events

- [The voice of the collective](https://www.stnewhorizons.org/ai/events/STH_borg_story.78.md) (`STH_borg_story.78`)

### Flags set

`first_contact_cochrane_alive`

## Triggered By (1)

Events that fire this event:

- [April fourth, two thousand sixty-three](https://www.stnewhorizons.org/ai/events/STH_borg_story.75.md) (`STH_borg_story.75`) - via option 1 "Destroy the Sphere."

## Triggers (1)

Events this event fires:

- [The voice of the collective](https://www.stnewhorizons.org/ai/events/STH_borg_story.78.md) (`STH_borg_story.78`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 15.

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
- depth 11: [The Borg advance](https://www.stnewhorizons.org/ai/events/STH_borg_story.82.md) (`STH_borg_story.82`)
- depth 12: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.80.md) (`STH_borg_story.80`)
- depth 13: [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) (`STH_borg_story.79`)
- depth 14: [The voice of the collective](https://www.stnewhorizons.org/ai/events/STH_borg_story.78.md) (`STH_borg_story.78`)
- depth 15: [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.76.md) (`STH_borg_story.76`) <- **this event**

## Flags set by this event

`first_contact_cochrane_alive`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
