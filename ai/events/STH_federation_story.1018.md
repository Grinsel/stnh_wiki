# \[klingon_killed_leader.GetName\] dies

- **Type:** Event
- **ID:** `STH_federation_story.1018`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1018](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1018)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** \[klingon_killed_leader.GetName\] dies (text key `STH_federation_story.1018.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingonTMPEra` ([image](https://www.stnewhorizons.org/pictures/klingonTMPEra.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Admiral \[leader_name_ref.GetName\] returns with the news that they were unsuccessful in their attempts to save the Klingon injured who passed from their wounds in the early hours. Worryingly the damage to the Klingons and their ship appears to be consistant with Starfleet weaponary, to make matters worse the Klingons are demanding we hand over \[leader_name_ref.GetName\] for crimes against the Empire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"ufp_undiscovered_country_leader"* is set
  - Remember this as target *"leader_name_ref"*

## Options (2)

1. Hand over the Admiral.
2. Refuse to surrender the Admiral.

## Option 1 of 2: Hand over the Admiral.

Button text key: `STH_federation_story.1018.a`

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"ufp_undiscovered_country_leader"* is set
  - Remember this globally as target *"ufp_undiscovered_country_leader_rura_penthe"*
  - Exile leader as: ufp_undiscovered_country_leader_rura_penthe
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1019](https://www.stnewhorizons.org/ai/events/STH_federation_story.1019.md)

### Triggers events

- [Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1019.md) (`STH_federation_story.1019`)

## Option 2 of 2: Refuse to surrender the Admiral.

Button text key: `STH_federation_story.1018.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1020](https://www.stnewhorizons.org/ai/events/STH_federation_story.1020.md)

### Triggers events

- [Demand Compensation](https://www.stnewhorizons.org/ai/events/STH_federation_story.1020.md) (`STH_federation_story.1020`)

## Triggered By (1)

Events that fire this event:

- [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1024.md) (`STH_federation_story.1024`) - via option 1 "Demand a prisoner."

## Triggers (2)

Events this event fires:

- [Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1019.md) (`STH_federation_story.1019`) - from option 1
- [Demand Compensation](https://www.stnewhorizons.org/ai/events/STH_federation_story.1020.md) (`STH_federation_story.1020`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 13.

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
- depth 12: [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1024.md) (`STH_federation_story.1024`)
- depth 13: [\[klingon_killed_leader.GetName\] dies](https://www.stnewhorizons.org/ai/events/STH_federation_story.1018.md) (`STH_federation_story.1018`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
