# \[klingon_killed_leader.GetName\] dies

- **Type:** Event
- **ID:** `STH_federation_story.1024`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1024](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1024)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** \[klingon_killed_leader.GetName\] dies (text key `STH_federation_story.1024.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_klingon_murder4` ([image](https://www.stnewhorizons.org/pictures/klingon_murder4.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The howls from the Klingon warriors alert the honoured dead in Sto-vo-Kor that a new warrior is travelling to dine in the mighty halls. \[klingon_killed_leader.GetName\] joins the list of the honoured dead, despite the efforts from the Starfleet team.

Honour must be restored and the Federation must pay for this act of betrayal and hand over the Admiral.

## Options (1)

1. Demand a prisoner.

## Option 1 of 1: Demand a prisoner.

Button text key: `STH_federation_story.1024.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1018](https://www.stnewhorizons.org/ai/events/STH_federation_story.1018.md)

### Triggers events

- [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1018.md) (`STH_federation_story.1018`)

## Triggered By (1)

Events that fire this event:

- [Federation Doctor arrives](https://www.stnewhorizons.org/ai/events/STH_federation_story.1017.md) (`STH_federation_story.1017`) - via option 1 "It is all in the doctors hands."

## Triggers (1)

Events this event fires:

- [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1018.md) (`STH_federation_story.1018`) - from option 1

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
- depth 9: [Klingon Ship attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md) (`STH_federation_story.1015`)
- depth 10: [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_federation_story.1016.md) (`STH_federation_story.1016`)
- depth 11: [Federation Doctor arrives](https://www.stnewhorizons.org/ai/events/STH_federation_story.1017.md) (`STH_federation_story.1017`)
- depth 12: [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1024.md) (`STH_federation_story.1024`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
