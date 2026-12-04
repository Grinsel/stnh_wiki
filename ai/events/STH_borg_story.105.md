# First Contact

- **Type:** Event
- **ID:** `STH_borg_story.105`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.105](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** First Contact (text key `STH_borg_story.105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_first_contact` ([image](https://www.stnewhorizons.org/pictures/first_contact.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

History records First Contact, in Human context, to specifically refer to the first official publicly and globally known contact between Humans and extraterrestrials. The First Contact took place on the evening of April 5, 2063, when a Vulcan survey ship, the T'Plana-Hath, having detected the warp signature of the Phoenix, touched down in Bozeman, central Montana. And just as history records, the events play out thanks to the efforts of the crew of \[sth_first_contact_ship.GetName\]. The Phoenix may never have survived its flight, but its attempt did not go unnoticed by the Vulcans and a 'persuaded' Doctor Cochrane was there to greet them. Thankfully Vulcan's increased words of caution about humanities attempts to travel further into space some one hundred years later were met with the same deaf ears from early Starfleet Admirals and a very determined Captain Archer.

## Options (1)

1. Time to return to the future.

## Option 1 of 1: Time to return to the future.

Button text key: `STH_borg_story.105.a`

### Effects

- Set country flag *"first_contact_ok"*
- Trigger event [STH_borg_story.111](https://www.stnewhorizons.org/ai/events/STH_borg_story.111.md) after 2 days

### Triggers events

- [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.111.md) (`STH_borg_story.111`)

### Flags set

`first_contact_ok`

## Triggered By (1)

Events that fire this event:

- [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Borg Invasion defeated](https://www.stnewhorizons.org/ai/events/STH_borg_story.111.md) (`STH_borg_story.111`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Borg Cube Defeated!](https://www.stnewhorizons.org/ai/events/STH_borg_story.62.md) (`STH_borg_story.62`)
- depth 1: [They went back and assimilated Earth](https://www.stnewhorizons.org/ai/events/STH_borg_story.73.md) (`STH_borg_story.73`)
- depth 2: [Borg Invasion successful](https://www.stnewhorizons.org/ai/events/STH_borg_story.112.md) (`STH_borg_story.112`)
- depth 3: [First Contact Failed](https://www.stnewhorizons.org/ai/events/STH_borg_story.107.md) (`STH_borg_story.107`)
- depth 4: [`STH_borg_story.102`](https://www.stnewhorizons.org/ai/events/STH_borg_story.102.md)
- depth 5: [First Contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.105.md) (`STH_borg_story.105`) <- **this event**

## Flags set by this event

`first_contact_ok`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
