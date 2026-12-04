# Message from Son'a Prime

- **Type:** Event
- **ID:** `STH_sona_story.30`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.30](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.30)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Message from Son'a Prime (text key `STH_sona_story.30.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

Attention \[Root.GetRulerTitle\] \[Root.GetRulerName\], I am Adhar \[sona_command.GetRulerName\] of the Son'a Command. By now you are aware of the incident within the Briar Patch, whilst you may have been victorious note that this is not over and we shall have our revenge.

## Options (1)

1. This is not over.

## Option 1 of 1: This is not over.

Button text key: `STH_sona_story.30.a`

### Effects

- **Response text:** We look forward to peace between our worlds.
- Apply opinion modifier *"opinion_insult"* towards Target "sona command"
- **Target "sona command":**
  - Set country flag *"country_betrayer"* (900 days)

### Flags set

`country_betrayer`

## Triggered By (1)

Events that fire this event:

- [Our forces were defeated](https://www.stnewhorizons.org/ai/events/STH_sona_story.28.md) (`STH_sona_story.28`) - via option 2 "React with anger."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [We're getting too old for this!](https://www.stnewhorizons.org/ai/events/STH_sona_story.27.md) (`STH_sona_story.27`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [We're getting too old for this!](https://www.stnewhorizons.org/ai/events/STH_sona_story.27.md) (`STH_sona_story.27`)
- depth 1: [Our forces were defeated](https://www.stnewhorizons.org/ai/events/STH_sona_story.28.md) (`STH_sona_story.28`)
- depth 2: [The Son'a wish to negotiate a cease-fire](https://www.stnewhorizons.org/ai/events/STH_sona_story.29.md) (`STH_sona_story.29`)
- depth 2: [Message from Son'a Prime](https://www.stnewhorizons.org/ai/events/STH_sona_story.30.md) (`STH_sona_story.30`) <- **this event**

## Flags set by this event

`country_betrayer`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
