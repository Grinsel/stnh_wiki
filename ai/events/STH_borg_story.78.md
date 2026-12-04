# The voice of the collective

- **Type:** Event
- **ID:** `STH_borg_story.78`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.78](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.78)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** The voice of the collective (text key `STH_borg_story.78.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_montanaAttack` ([image](https://www.stnewhorizons.org/pictures/montanaAttack.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

Before the team can digest the news, a transmission is received from their ship in orbit. They have lost contact with main engineering and humidity levels have risen seventy-three percent and the temperature has jumped ten degrees in the last hour. The Captain recognises the signs, the Borg on their ship. The away team must decide whether to send the Captain or Commander back to the ship, whilst the other must ensure the Phoenix rises from the ashes.

## Options (2)

1. The Commander should remain.
2. The Captain should remain.

## Option 1 of 2: The Commander should remain.

Button text key: `STH_borg_story.78.b`

### Effects

- Set country flag *"first_contact_captain"*
- Trigger event [STH_borg_story.79](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) after 2 days

### Triggers events

- [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) (`STH_borg_story.79`)

### Flags set

`first_contact_captain`

## Option 2 of 2: The Captain should remain.

Button text key: `STH_borg_story.78.a`

### Effects

- Set country flag *"first_contact_commander"*
- Trigger event [STH_borg_story.79](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) after 2 days

### Triggers events

- [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) (`STH_borg_story.79`)

### Flags set

`first_contact_commander`

## Triggered By (2)

Events that fire this event:

- [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.76.md) (`STH_borg_story.76`) - via option 1 "Zefram Cochrane is alive."
- [Bozeman, Montana](https://www.stnewhorizons.org/ai/events/STH_borg_story.77.md) (`STH_borg_story.77`) - via option 1 "Zeframe Cochrane is dead."

## Triggers (1)

Events this event fires:

- [Borg on \[sth_first_contact_ship.GetName\]](https://www.stnewhorizons.org/ai/events/STH_borg_story.79.md) (`STH_borg_story.79`) - from option 1, option 2

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 14.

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
- depth 14: [The voice of the collective](https://www.stnewhorizons.org/ai/events/STH_borg_story.78.md) (`STH_borg_story.78`) <- **this event**

## Flags set by this event

`first_contact_captain`, `first_contact_commander`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
