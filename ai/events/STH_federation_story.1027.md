# Asassination attempted foiled

- **Type:** Event
- **ID:** `STH_federation_story.1027`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1027](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1027)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Asassination attempted foiled (text key `STH_federation_story.1027.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_assassin_captured` ([image](https://www.stnewhorizons.org/pictures/assassin_captured.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

In the early hours of the morning, the on duty security officer picked up a tripped alarm on a storage locker, with nothing else to do the officer sends a secuirty team to investigate.

On arriving at the destination they find a small team of officers attempting to break into a weapons locker, caught off-guard the trio of officers engage an emergency transporter and vanish.

All evidence suggests that we have managed to stop some sort of covert assassination attempt, presumably on the Klingon vessel. With no further evidence to go on, all we can do now is wait for the next stage of talks and be thankful nothing worse came from this.

## Options (1)

1. What just happened?

## Option 1 of 1: What just happened?

Button text key: `STH_federation_story.1026.a`

### Effects

- Gain Influence +55, Unity +20
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1028](https://www.stnewhorizons.org/ai/events/STH_federation_story.1028.md)
- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1029](https://www.stnewhorizons.org/ai/events/STH_federation_story.1029.md)

### Triggers events

- [Time to depart](https://www.stnewhorizons.org/ai/events/STH_federation_story.1028.md) (`STH_federation_story.1028`)
- [`STH_federation_story.1029`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1029.md)

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Time to depart](https://www.stnewhorizons.org/ai/events/STH_federation_story.1028.md) (`STH_federation_story.1028`) - from option 1
- [`STH_federation_story.1029`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1029.md) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 9.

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
- depth 9: [Asassination attempted foiled](https://www.stnewhorizons.org/ai/events/STH_federation_story.1027.md) (`STH_federation_story.1027`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
