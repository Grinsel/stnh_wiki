# Metaphasic Collection Begins

- **Type:** Event
- **ID:** `STH_sona_story.18`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.18](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.18)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Metaphasic Collection Begins (text key `STH_sona_story.18.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_planet` ([image](https://www.stnewhorizons.org/pictures/baku_planet.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

Son'a Command has notified us that they have begun operations to strip the rings of Ba'ku of the particles that provide the life-giving radiation. Our lead scientist on the mission reports that they have concerns that the Ba'ku may not have been relocated to a new home as promised, but are now enslaved somewhere within Son'a territory.

The operation will end with the destruction of the planet and the loss of a world close to paradise.

## Options (1)

1. It was for the greater good.

## Option 1 of 1: It was for the greater good.

Button text key: `STH_sona_story.18.a`

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Physics Research
  - `value = 12`
  - `min = 350`
  - `max = 100000`
- **Gain monthly resources (scaled):**
  - Resource: Cordrazine
  - `value = 12`
  - `min = 350`
  - `max = 100000`

## Triggered By (1)

Events that fire this event:

- [Harvest the Planet](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) (`STH_sona_story.17`) - via option 1 "Destroy that wretched world."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)
- depth 6: [Harvest the Planet](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) (`STH_sona_story.17`)
- depth 7: [Metaphasic Collection Begins](https://www.stnewhorizons.org/ai/events/STH_sona_story.18.md) (`STH_sona_story.18`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
