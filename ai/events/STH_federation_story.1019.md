# Rura Penthe

- **Type:** Event
- **ID:** `STH_federation_story.1019`
- **Listed in:** [Events > STH_federation_story](groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1019](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1019)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Rura Penthe (text key `STH_federation_story.1019.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_rura_penthe_1` ([image](https://www.stnewhorizons.org/pictures/rura_penthe_1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The Starfleet officer and his medical doctor have been handed to us. They will be sent to the prison planet of Rura Penthe where they will be the rest of the accursed days digging Dilithium from that hellish rock and regretting their crimes against our people.

## Options (1)

1. A lenient offer.

## Option 1 of 1: A lenient offer.

Button text key: `STH_federation_story.1019.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1030](STH_federation_story.1030.md) after 5 days

### Triggers events

- [Plot against the Khitomer Conference](STH_federation_story.1030.md) (`STH_federation_story.1030`)

## Triggered By (1)

Events that fire this event:

- [\[klingon_killed_leader.GetName\] dies](STH_federation_story.1018.md) (`STH_federation_story.1018`) - via option 1 "Hand over the Admiral."

## Triggers (1)

Events this event fires:

- [Plot against the Khitomer Conference](STH_federation_story.1030.md) (`STH_federation_story.1030`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](STH_federation_story.1000.md); this event is at depth 14.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 4: [The Undiscovered Country](STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](STH_federation_story.1011.md) (`STH_federation_story.1011`)
- depth 6: [Federation Hospitality](STH_federation_story.1012.md) (`STH_federation_story.1012`)
- depth 7: [The Undiscovered Country](STH_federation_story.1013.md) (`STH_federation_story.1013`)
- depth 8: [`STH_federation_story.1014`](STH_federation_story.1014.md)
- depth 9: [Klingon Ship attacked](STH_federation_story.1015.md) (`STH_federation_story.1015`)
- depth 10: [Klingons call for aid](STH_federation_story.1016.md) (`STH_federation_story.1016`)
- depth 11: [Federation Doctor arrives](STH_federation_story.1017.md) (`STH_federation_story.1017`)
- depth 12: [\[klingon_killed_leader.GetName\] dies](STH_federation_story.1024.md) (`STH_federation_story.1024`)
- depth 13: [\[klingon_killed_leader.GetName\] dies](STH_federation_story.1018.md) (`STH_federation_story.1018`)
- depth 14: [Rura Penthe](STH_federation_story.1019.md) (`STH_federation_story.1019`) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
