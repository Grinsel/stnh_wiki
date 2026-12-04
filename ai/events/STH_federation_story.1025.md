# Assassination attempt prevented

- **Type:** Event
- **ID:** `STH_federation_story.1025`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1025](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Assassination attempt prevented (text key `STH_federation_story.1025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federation_attack` ([image](https://www.stnewhorizons.org/pictures/federation_attack.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

As both ships settled into the night shift the calm was disrupted by the sounds of torpedoes slamming into the unshielded hull of the Klingon envoy ship. The tactical officer on the night shift was able to wrestle the shields up before any further strikes could be made against the Flagship. Critically damaged, but still operational an alarm triggers indicating intruders have beamed onto the ship. Sending a contingent of warriors to intercept the would-be assassins allows us to capture a trio of Starfleet officers.

Before they can be questioned each officer ingests a suicide capsule, at least they have enough honour to refuse to be captured alive...

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Event chain *"undiscovered_country_event_chain"* is active
- **Then do:**
  - End event chain: *"undiscovered_country_event_chain"*

## Options (2)

1. These talks are over.
2. Demand apology.

## Option 1 of 2: These talks are over.

Button text key: `STH_federation_story.1025.a`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1026](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md)

### Triggers events

- [Klingons Attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md) (`STH_federation_story.1026`)

## Option 2 of 2: Demand apology.

Button text key: `STH_federation_story.1025.b`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1022](https://www.stnewhorizons.org/ai/events/STH_federation_story.1022.md)

### Triggers events

- [Demand Tribute](https://www.stnewhorizons.org/ai/events/STH_federation_story.1022.md) (`STH_federation_story.1022`)

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.1014`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1014.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Demand Tribute](https://www.stnewhorizons.org/ai/events/STH_federation_story.1022.md) (`STH_federation_story.1022`) - from option 2
- [Klingons Attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md) (`STH_federation_story.1026`) - from option 1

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
- depth 9: [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `undiscovered_country_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_klingonTMPEra`
- **Source file:** `STH_federation_event_chains.txt`
- **Other events referring to it (7):** [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`), [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) (`STH_federation_story.1004`), [Klingons Attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md) (`STH_federation_story.1026`), [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`), [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`), [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`), [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
