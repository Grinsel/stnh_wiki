# Rescue attempt fails

- **Type:** Event
- **ID:** `STH_federation_story.1033`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1033](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1033)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Rescue attempt fails (text key `STH_federation_story.1033.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_rura_penthe_3` ([image](https://www.stnewhorizons.org/pictures/rura_penthe_3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Following repeated scans of the planets surface, no signs of life could be found. A detailed scan finds a faint trace of the hidden transponder, but no sign of the Admiral or doctor.

Unable to wait any longer we can only assume they did not manage surive the inhospitable conditions on the surface, sadly we must now consider them dead and continue onward to Khitomer.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - +500 Add Experience
- **The owner:**
  - Set country flag *"rura_penthe_leader_died"*

## Options (1)

1. Onwards to Khitomer.

## Option 1 of 1: Onwards to Khitomer.

Button text key: `STH_federation_story.1031.a`

### Effects

- **Target "ufp undiscovered country leader rura penthe":**
  - Transfer ownership to: The root scope -> The owner
  - **Kill leader:**
    - Show Notification: **yes**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1034](https://www.stnewhorizons.org/ai/events/STH_federation_story.1034.md) after 3 days
- **The root scope -> The owner:**
  - Trigger event [STH_federation_story.1053](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) after 1 days

### Triggers events

- [Mysterious singal over Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1034.md) (`STH_federation_story.1034`)
- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`)

## Triggers (2)

Events this event fires:

- [Mysterious singal over Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1034.md) (`STH_federation_story.1034`) - from option 1
- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 12.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`)
- depth 6: [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)
- depth 7: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`)
- depth 8: [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md)
- depth 9: [Asassination attempted foiled](https://www.stnewhorizons.org/ai/events/STH_federation_story.1027.md) (`STH_federation_story.1027`)
- depth 10: [`STH_federation_story.1029`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1029.md)
- depth 11: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`)
- depth 12: [Rescue attempt fails](https://www.stnewhorizons.org/ai/events/STH_federation_story.1033.md) (`STH_federation_story.1033`) <- **this event**

## Flags set by this event

`rura_penthe_leader_died`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
