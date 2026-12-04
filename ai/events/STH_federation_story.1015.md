# Klingon Ship attacked

- **Type:** Event
- **ID:** `STH_federation_story.1015`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1015](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1015)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Klingon Ship attacked (text key `STH_federation_story.1015.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federation_attack` ([image](https://www.stnewhorizons.org/pictures/federation_attack.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

As both ships settled into the night shift the calm was disrupted by the sounds of torpedoes slamming into the unshielded hull of the Klingon envoy ship. As explosions rip through the unprotected internal sections of the ship, un-noticed by the Klingon crew a team of space suited assassins beam onto the now powerless Klingon battleship.

Warriors caught unaware whilst trying to restore power to their vessel are easily phasered down by the team as they make their way towards the Chancellors chambers.

Reaching \[vi_tuc_klingons.GetRulerName\] the assailants fire at the Klingon leader, causing life threatening injuries before beaming away leaving a scene of complete chaos.

**Condition** (this text is used if):

- Country flag *"chancellor_killed"* is set

## Description variant 2 of 2

As both ships settled into the night shift the calm was disrupted by the sounds of torpedoes slamming into the unshielded hull of the Klingon envoy ship. As power failed throughout the damaged sections of the ship, un-noticed by the Klingon crew a team of space suited assassins beam onto the now powerless Klingon battleship.

Warriors caught unaware whilst trying to restore power to their vessel are easily phasered down by the team as they make their way towards the Chancellors chambers.

Reaching \[vi_tuc_klingons.GetRulerName\] the assailants fire at the Klingon leader, but Azetbur manages to dive in front of the attack taking the brunt of the damage. The assassins depart leaving behind a scene of destruction.

**Condition** (this text is used if):

- Country flag *"daughter_killed"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Remember this as target *"vi_tuc_klingons"*

## Options (1)

1. The Klingons call for help.

## Option 1 of 1: The Klingons call for help.

Button text key: `STH_federation_story.1015.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1016](https://www.stnewhorizons.org/ai/events/STH_federation_story.1016.md)

### Triggers events

- [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_federation_story.1016.md) (`STH_federation_story.1016`)

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_federation_story.1016.md) (`STH_federation_story.1016`) - from option 1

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
- depth 9: [Klingon Ship attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md) (`STH_federation_story.1015`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
