# The Son'a wish to negotiate a cease-fire

- **Type:** Event
- **ID:** `STH_sona_story.29`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.29](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.29)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** The Son'a wish to negotiate a cease-fire (text key `STH_sona_story.29.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], I am Adhar \[sona_command.GetRulerName\] of the Son'a Command. We wish to extend an apology for the incident within the Briar Patch. It was the act of one desperate individual seeking to reclaim a life that we have left behind many years ago. We now only wish to put this incident behind us and move on. Do you accept this proposal?

## Options (2)

1. Accept.
2. Reject.

## Option 1 of 2: Accept.

Button text key: `STH_sona_story.29.a`

### Effects

- **Response text:** We look forward to peace between our worlds.
- **Pick a random country:**
  - **Where:**
    - Country flag *"sona_command"* is set
  - Apply opinion modifier *"assassination_forgiven"* towards Target "baku planet country"

## Option 2 of 2: Reject.

Button text key: `STH_sona_story.29.b`

### Effects

- **Response text:** It would be short sighted to reject our offer of peace.
- **Pick a random country:**
  - **Where:**
    - Country flag *"sona_command"* is set
  - Apply opinion modifier *"opinion_outraged"* towards Target "baku planet country"

## Triggered By (1)

Events that fire this event:

- [Our forces were defeated](https://www.stnewhorizons.org/ai/events/STH_sona_story.28.md) (`STH_sona_story.28`) - via option 1 "Issue an apology."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [We're getting too old for this!](https://www.stnewhorizons.org/ai/events/STH_sona_story.27.md) (`STH_sona_story.27`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [We're getting too old for this!](https://www.stnewhorizons.org/ai/events/STH_sona_story.27.md) (`STH_sona_story.27`)
- depth 1: [Our forces were defeated](https://www.stnewhorizons.org/ai/events/STH_sona_story.28.md) (`STH_sona_story.28`)
- depth 2: [The Son'a wish to negotiate a cease-fire](https://www.stnewhorizons.org/ai/events/STH_sona_story.29.md) (`STH_sona_story.29`) <- **this event**
- depth 2: [Message from Son'a Prime](https://www.stnewhorizons.org/ai/events/STH_sona_story.30.md) (`STH_sona_story.30`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
