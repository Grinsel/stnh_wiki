# Both Leaders Killed

- **Type:** Event
- **ID:** `STH_federation_story.1039`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1039](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1039)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Both Leaders Killed (text key `STH_federation_story.1039.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_KhitomerBad` ([image](https://www.stnewhorizons.org/pictures/KhitomerBad.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The assassin is able to fire two quick shots from his sniper rifle before the Starfleet crew are able to take the assailant down. The cries from the crowd are enough to confirm that the shots have found their targets and that the Klingon Chancellor and Federation President are both dead.

With the attacker's job now complete, they are revealed to be a Klingon before they beam away.

## Options (1)

1. This is a tragedy.

## Option 1 of 1: This is a tragedy.

Button text key: `STH_federation_story.1039.a`

### Effects

- **The owner:**
  - Gain Unity -100, Influence -250
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - **Kill leader:**
      - Show Notification: **yes**
- **The leader:**
  - -25 Add Experience
- **The fleet:**
  - Set Event Locked: **no**
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1040](https://www.stnewhorizons.org/ai/events/STH_federation_story.1040.md)
  - Set country flag *"undiscovered_assassination_success_2"*
  - Apply opinion modifier *"opinion_leader_assassinated"* towards Target "united federation of planets"
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - **Kill leader:**
      - Show Notification: **yes**

### Triggers events

- [Leaders Assassinated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1040.md) (`STH_federation_story.1040`)

### Flags set

`undiscovered_assassination_success_2`

## Triggered By (1)

Events that fire this event:

- [Stop the Assassins](https://www.stnewhorizons.org/ai/events/STH_federation_story.1056.md) (`STH_federation_story.1056`) - via option 1 "Defend the President."

## Triggers (1)

Events this event fires:

- [Leaders Assassinated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1040.md) (`STH_federation_story.1040`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 15.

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
- depth 12: [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1035.md) (`STH_federation_story.1035`)
- depth 13: [Wrong us... shall we not revenge?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1037.md) (`STH_federation_story.1037`)
- depth 14: [Stop the Assassins](https://www.stnewhorizons.org/ai/events/STH_federation_story.1056.md) (`STH_federation_story.1056`)
- depth 15: [Both Leaders Killed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1039.md) (`STH_federation_story.1039`) <- **this event**

## Flags set by this event

`undiscovered_assassination_success_2`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
