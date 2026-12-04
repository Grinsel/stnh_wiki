# Will there be peace

- **Type:** Event
- **ID:** `STH_federation_story.1047`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1047](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1047)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Will there be peace (text key `STH_federation_story.1047.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

With the traitor Chang defeated, it is time to once again turn attention back to the Khitomer Summit. Many Klingons will have supported his crusade against the Federation, and it is clear that many within Starfleet shared his views, but the Empire must evolve, new threats will emerge, is it time to put aside our difference and find an ally in Starfleet?

## Trigger Conditions

The event can only fire if:

- Country flag *"klingon_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Event chain *"undiscovered_country_event_chain"* is active
- **Then do:**
  - End event chain: *"undiscovered_country_event_chain"*

## Options (2)

1. Sign the Accords.
2. Reject the Accords.

## Option 1 of 2: Sign the Accords.

Button text key: `STH_federation_story.1047.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1049](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **+10 priority**
- **+10 priority**
- **+10 priority**
- **+1000 priority**
- **+20 priority**

### Triggers events

- [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`)

## Option 2 of 2: Reject the Accords.

Button text key: `STH_federation_story.1047.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1048](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **+2 priority**
- **+3 priority**
- **+5 priority**
- **+10 priority**
- **+20 priority**
- **+20 priority**

### Triggers events

- [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`)

## Triggered By (2)

Events that fire this event:

- [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md) - via its own effects (not a specific option)
- [`STH_federation_story.1059`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1059.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`) - from option 2
- [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_federation_story.1058`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1058.md)
- depth 1: [General Chang defeated](https://www.stnewhorizons.org/ai/events/STH_federation_story.1046.md) (`STH_federation_story.1046`)
- depth 1: [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`) <- **this event**
- depth 2: [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`)
- depth 2: [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`)
- depth 3: [Historic Agreement between Federation and Klingons](https://www.stnewhorizons.org/ai/events/STH_federation_story.1050.md) (`STH_federation_story.1050`)
- depth 2: [`STH_federation_story.1059`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1059.md)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `undiscovered_country_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_klingonTMPEra`
- **Source file:** `STH_federation_event_chains.txt`
- **Other events referring to it (7):** [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`), [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) (`STH_federation_story.1004`), [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`), [Klingons Attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md) (`STH_federation_story.1026`), [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`), [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`), [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
