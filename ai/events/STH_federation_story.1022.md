# Demand Tribute

- **Type:** Event
- **ID:** `STH_federation_story.1022`
- **Listed in:** [Events > STH_federation_story](groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1022](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1022)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Demand Tribute (text key `STH_federation_story.1022.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingonLeadership1` ([image](https://www.stnewhorizons.org/pictures/klingonLeadership1.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The High Council has met following the events of recent days and have agreed that although the outcome could have been worse, the insult against the Empire should be repayed with some form of tribute and recompense from the Federation.

## Options (1)

1. Demand Tribute.

## Option 1 of 1: Demand Tribute.

Button text key: `STH_federation_story.1022.a`

### Effects

- Set country flag *"vi_demanded_compensation"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1023](STH_federation_story.1023.md)

### Triggers events

- [Tribute Demanded](STH_federation_story.1023.md) (`STH_federation_story.1023`)

### Flags set

`vi_demanded_compensation`

## Triggered By (2)

Events that fire this event:

- [Federation Doctor arrives](STH_federation_story.1017.md) (`STH_federation_story.1017`) - via option 1 "It is all in the doctors hands."
- [Assassination attempt prevented](STH_federation_story.1025.md) (`STH_federation_story.1025`) - via option 2 "Demand apology."

## Triggers (1)

Events this event fires:

- [Tribute Demanded](STH_federation_story.1023.md) (`STH_federation_story.1023`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](STH_federation_story.1000.md); this event is at depth 10.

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
- depth 9: [Assassination attempt prevented](STH_federation_story.1025.md) (`STH_federation_story.1025`)
- depth 10: [Demand Tribute](STH_federation_story.1022.md) (`STH_federation_story.1022`) <- **this event**

## Flags set by this event

`vi_demanded_compensation`

---

[Events index](index.md) | [All areas](../index.md)
