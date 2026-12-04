# Demand Compensation

- **Type:** Event
- **ID:** `STH_federation_story.1020`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1020](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Demand Compensation (text key `STH_federation_story.1020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingonTMPEra` ([image](https://www.stnewhorizons.org/pictures/klingonTMPEra.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

These acts by the Federation cannot be allowed to remain unchallenged they dishonour our warriors and all those who fight for the Empire. The shouts of fury ring loud across Qo'nos demanding retribution.

**Condition** (this text is used if):

- **Not:** Country flag *"vi_demanded_compensation"* is set

## Description variant 2 of 2

Starfleet has dared to defy our demands for compensation for the acts of their vessel and crew against our envoy vessel. This act of dishonour insults all Klingons and it cannot be allowed to remain unchallenged for all powers will see the Klingon Empire as weak and pathetic.

**Condition** (this text is used if):

- Country flag *"vi_demanded_compensation"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Add Casus Belli:**
  - Type: Cb Honour Revenge
  - Who: Event Target:United Federation Of Planets
  - `days = 600`

## Options (2)

1. No War.
2. Declare War.

## Option 1 of 2: No War.

Button text key: `STH_federation_story.1020.a`

## Option 2 of 2: Declare War.

Button text key: `STH_federation_story.1020.b`

### Effects

- Tiny Fixed Unity Cost: **yes**
- **Declare War:**
  - **Target:** event_target:united_federation_of_planets
  - Attacker War Goal: Wg Honour Revenge
- **For every country:**
  - **Where:**
    - Has communications with Target "united federation of planets"
    - **Not:** Is the same as Target "klingon empire"
  - Trigger event [STH_federation_story.1021](https://www.stnewhorizons.org/ai/events/STH_federation_story.1021.md)

### Triggers events

- [Klingon Empire & UFP go to War](https://www.stnewhorizons.org/ai/events/STH_federation_story.1021.md) (`STH_federation_story.1021`)

## Triggered By (2)

Events that fire this event:

- [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1018.md) (`STH_federation_story.1018`) - via option 2 "Refuse to surrender the Admiral."
- [Tribute Demanded](https://www.stnewhorizons.org/ai/events/STH_federation_story.1023.md) (`STH_federation_story.1023`) - via option 2 "Pay and apologise."

## Triggers (1)

Events this event fires:

- [Klingon Empire & UFP go to War](https://www.stnewhorizons.org/ai/events/STH_federation_story.1021.md) (`STH_federation_story.1021`) - from option 2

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
- depth 9: [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`)
- depth 10: [Demand Tribute](https://www.stnewhorizons.org/ai/events/STH_federation_story.1022.md) (`STH_federation_story.1022`)
- depth 11: [Tribute Demanded](https://www.stnewhorizons.org/ai/events/STH_federation_story.1023.md) (`STH_federation_story.1023`)
- depth 12: [Demand Compensation](https://www.stnewhorizons.org/ai/events/STH_federation_story.1020.md) (`STH_federation_story.1020`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
