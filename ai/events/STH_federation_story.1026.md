# Klingons Attacked

- **Type:** Event
- **ID:** `STH_federation_story.1026`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1026](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1026)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Klingons Attacked (text key `STH_federation_story.1026.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingonLeadership3` ([image](https://www.stnewhorizons.org/pictures/klingonLeadership3.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

The Klingon vessel appears to have surived whomever attacked the ship, General Chang appears on screen accusing our ship of firing on his ship. Our Science Officer cannot explain the scenario that played out just minuits ago, the Klingons were clearly fired on, but no such order came from our ship.

To make matters worse the bodies of three Starfleet crew members were found onboard the Klingon ship, however they killed themselves before they could be questioned.

General Chang has declared the talks over and that we have not heard the last of this insult.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Event chain *"undiscovered_country_event_chain"* is active
- **Then do:**
  - End event chain: *"undiscovered_country_event_chain"*

## Options (1)

1. What just happened?

## Option 1 of 1: What just happened?

Button text key: `STH_federation_story.1026.a`

### Effects

- Gain Influence -35
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"fed_undiscovered_leader"* is set
  - Lose trait: **Leader is Escorting a Diplomat**

## Triggered By (1)

Events that fire this event:

- [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`) - via option 1 "These talks are over."

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 10.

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
- depth 10: [Klingons Attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md) (`STH_federation_story.1026`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `undiscovered_country_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_klingonTMPEra`
- **Source file:** `STH_federation_event_chains.txt`
- **Other events referring to it (7):** [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`), [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) (`STH_federation_story.1004`), [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`), [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`), [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`), [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`), [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
