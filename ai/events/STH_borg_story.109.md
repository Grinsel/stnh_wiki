# A new first contact

- **Type:** Event
- **ID:** `STH_borg_story.109`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.109](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.109)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** A new first contact (text key `STH_borg_story.109.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_first_contact` ([image](https://www.stnewhorizons.org/pictures/first_contact.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

History records First Contact, in Human context, to specifically refer to the first official publicly and globally known contact between Humans and extraterrestrials. The First Contact took place on the evening of April 5, 2063, when a Vulcan survey ship, the T'Plana-Hath, having detected the failed warp signature of the Phoenix, touched down in Bozeman, central Montana. Private records from the Vulcan High Command would later reveal that in addition to the earth ship mysterious debris was found above the planet. Further investigation at the time would almost make the Vulcan Science Directorate reevaluate its stance on time travel.

## Description variant 2 of 2

History records First Contact, in Human context, to specifically refer to the first official publicly and globally known contact between Humans and extraterrestrials. The First Contact took place on the evening of April 5, 2063, when a Vulcan survey ship, the T'Plana-Hath, having detected the failed warp signature of the Phoenix, touched down in Bozeman, central Montana. Private records from the Vulcan High Command would later reveal that in addition to the earth ship mysterious debris was found above the planet. History would forever remember Lily Sloane and her partner the deceased Zefram Cochrane.

## Options (1)

1. Time to return to the future.

## Option 1 of 1: Time to return to the future.

Button text key: `STH_borg_story.109.a`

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
- depth 5: [A new first contact](https://www.stnewhorizons.org/ai/events/STH_borg_story.109.md) (`STH_borg_story.109`) <- **this event**

## Flags set by this event

`first_contact_ok`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
