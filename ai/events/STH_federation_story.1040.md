# Leaders Assassinated

- **Type:** Event
- **ID:** `STH_federation_story.1040`
- **Listed in:** [Events > STH_federation_story](groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1040](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1040)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Leaders Assassinated (text key `STH_federation_story.1040.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_KhitomerBad` ([image](https://www.stnewhorizons.org/pictures/KhitomerBad.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The source of the commotion is quickly identified as a hidden assassin, a Klingon male, opens fire from a sniper rifle, the shots hit the rulers of the Klingon Empire and Federation killing both instantly. Looking over at the attacker the telltale sign of a Klingon transporter beam whisks him away.

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Options (1)

1. This is a tragedy.

## Option 1 of 1: This is a tragedy.

Button text key: `STH_federation_story.1039.a`

### Effects

- Trigger event [STH_federation_story.1045](STH_federation_story.1045.md) after 5 days

### Triggers events

- [Cry havoc, and let slip the Dogs of War](STH_federation_story.1045.md) (`STH_federation_story.1045`)

## Triggered By (1)

Events that fire this event:

- [Both Leaders Killed](STH_federation_story.1039.md) (`STH_federation_story.1039`) - via option 1 "This is a tragedy."

## Triggers (1)

Events this event fires:

- [Cry havoc, and let slip the Dogs of War](STH_federation_story.1045.md) (`STH_federation_story.1045`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](STH_federation_story.1000.md); this event is at depth 16.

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
- depth 9: [Asassination attempted foiled](STH_federation_story.1027.md) (`STH_federation_story.1027`)
- depth 10: [`STH_federation_story.1029`](STH_federation_story.1029.md)
- depth 11: [The Undiscovered Country](STH_federation_story.1053.md) (`STH_federation_story.1053`)
- depth 12: [The Khitomer Conference](STH_federation_story.1035.md) (`STH_federation_story.1035`)
- depth 13: [Wrong us... shall we not revenge?](STH_federation_story.1037.md) (`STH_federation_story.1037`)
- depth 14: [Stop the Assassins](STH_federation_story.1056.md) (`STH_federation_story.1056`)
- depth 15: [Both Leaders Killed](STH_federation_story.1039.md) (`STH_federation_story.1039`)
- depth 16: [Leaders Assassinated](STH_federation_story.1040.md) (`STH_federation_story.1040`) <- **this event**

---

[Events index](index.md) | [All areas](../index.md)
