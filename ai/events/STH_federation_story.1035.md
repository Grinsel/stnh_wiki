# The Khitomer Conference

- **Type:** Event
- **ID:** `STH_federation_story.1035`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1035](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1035)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Khitomer Conference (text key `STH_federation_story.1035.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_KhitomerConference` ([image](https://www.stnewhorizons.org/pictures/KhitomerConference.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

As \[khitomer_conf_ship.GetName\] enters orbit above Camp Khitomer, the bridge crew beam down determined to uncover the plot taking place at the peace talks. With dignitories from across the Federation member worlds, Klingon Empire and observers from other major powers all in attendance it seems as if the eyes of the galaxy are on the events taking place on the planet.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"khitomer_conf_ship"*

## Options (1)

1. Search the conference hall.

## Option 1 of 1: Search the conference hall.

Button text key: `STH_federation_story.1035.a`

### Effects

- **The fleet:**
  - Set Event Locked: **yes**
- Trigger event [STH_federation_story.1037](https://www.stnewhorizons.org/ai/events/STH_federation_story.1037.md)
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1036](https://www.stnewhorizons.org/ai/events/STH_federation_story.1036.md)

### Triggers events

- [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1036.md) (`STH_federation_story.1036`)
- [Wrong us... shall we not revenge?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1037.md) (`STH_federation_story.1037`)

## Triggered By (1)

Events that fire this event:

- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`) - via option 2 "Once more into the breach."

## Triggers (2)

Events this event fires:

- [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1036.md) (`STH_federation_story.1036`) - from option 1
- [Wrong us... shall we not revenge?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1037.md) (`STH_federation_story.1037`) - from option 1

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
- depth 12: [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1035.md) (`STH_federation_story.1035`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
