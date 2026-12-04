# Incoming Message from Qo'noS

- **Type:** Event
- **ID:** `STH_klingon_story.3023`
- **Listed in:** [Events > STH_klingon_story](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3023](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_story&selectedEvent=STH_klingon_story.3023)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_klingon_story` (faction: klingon, category: story, 88 events)
- **Title:** Incoming Message from Qo'noS (text key `STH_klingon_story.3023.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_klingon_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Greetings from the Klingon Empire, we are a proud race and so it does not come easy having to thank outsiders for coming to our aid and yet we are here thanking you for coming to our aid.

We can only hope this might lead to better longer-term relations between our worlds.

## Description variant 2 of 2

Starfleet came to aid us when we called for help, but do not mistake this for anything more than a simple thank you for aiding us on this occasion.

The Klingon Empire recognises this as no more than a one-off act, no more, no less! Expect no more from us than this simple message and never forget the Klingon Empire remains strong.

## Options (1)

1. It was our duty to help.

## Option 1 of 1: It was our duty to help.

Button text key: `STH_klingon_story.3023.a`

### Effects

- Large Scaling Unity Reward: **yes**
- Apply opinion modifier *"opinion_large_boost"* towards Target "klingon empire"
- **Add Trust:**
  - `amount = 50`
  - Who: Event Target:Klingon Empire

## Triggered By (1)

Events that fire this event:

- [Starfleet Aids us in Battle](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3021.md) (`STH_klingon_story.3021`) - via option 1 "Their help was valuable.", option 2 "They do not deserve too much praise."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Attacking Force Defeated](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3020.md) (`STH_klingon_story.3020`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Attacking Force Defeated](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3020.md) (`STH_klingon_story.3020`)
- depth 1: [Starfleet Aids us in Battle](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3021.md) (`STH_klingon_story.3021`)
- depth 1: [Starfleet defeats our ships](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3022.md) (`STH_klingon_story.3022`)
- depth 2: [Incoming Message from Qo'noS](https://www.stnewhorizons.org/ai/events/STH_klingon_story.3023.md) (`STH_klingon_story.3023`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
