# Unknown Probe

- **Type:** Event
- **ID:** `STH_federation_story.2206`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2206](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.2206)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Unknown Probe (text key `STH_federation_story.2206.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_whaleprobe1` ([image](https://www.stnewhorizons.org/pictures/whaleProbe1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The database is able to now match the signal to the song of humpback whales, extinct on Earth for centuries.

What connection the alien probe has with the humpbacks is impossible to tell, as the universal translator proves unable to interpret the song.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_federation_story.2206.a`

### Effects

- **Add Stored Research:**
  - Type: Society
  - `amount = 100`

## Triggered By (2)

Events that fire this event:

- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2205.md) (`STH_federation_story.2205`) - via option 1 "Match the whale species against our databanks."
- [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2208.md) (`STH_federation_story.2208`) - via option 1 "Attempt to hail the vessel again."

## Event Chain

Part of a chain of 33 events linked by triggering. Chain start: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.2000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2000.md)
- depth 1: [`STH_federation_story.2001`](https://www.stnewhorizons.org/ai/events/STH_federation_story.2001.md)
- depth 2: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2200.md) (`STH_federation_story.2200`)
- depth 3: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2204.md) (`STH_federation_story.2204`)
- depth 4: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2205.md) (`STH_federation_story.2205`)
- depth 5: [Unknown Probe](https://www.stnewhorizons.org/ai/events/STH_federation_story.2206.md) (`STH_federation_story.2206`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
