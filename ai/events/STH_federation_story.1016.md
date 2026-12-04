# Klingons call for aid

- **Type:** Event
- **ID:** `STH_federation_story.1016`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1016](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1016)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Klingons call for aid (text key `STH_federation_story.1016.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_klingon_murder` ([image](https://www.stnewhorizons.org/pictures/klingon_murder.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Klingon flagship is calling for assistance, they have sustained severe damage and have numerous casualties including the Chancellor, who is in critical condition in their sickbay.

**Condition** (this text is used if):

- Country flag *"chancellor_killed"* is set

## Description variant 2 of 2

The Klingon flagship is calling for assistance, they have sustained severe damage and have numerous casualties including the Lady Azetbur, who is in critical condition in their sickbay.

**Condition** (this text is used if):

- Country flag *"daughter_killed"* is set

## Options (2)

1. Offer help.
2. It is too risky to intervene.

## Option 1 of 2: Offer help.

Button text key: `STH_federation_story.1016.a`

### Requires

The option can only be picked if:

- Has Cordrazine: Amount: at least 50

### Effects

- Gain Cordrazine -50
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1017](https://www.stnewhorizons.org/ai/events/STH_federation_story.1017.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **+50 priority**

### Triggers events

- [Federation Doctor arrives](https://www.stnewhorizons.org/ai/events/STH_federation_story.1017.md) (`STH_federation_story.1017`)

## Option 2 of 2: It is too risky to intervene.

Button text key: `STH_federation_story.1016.b`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1051](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md)

### Triggers events

- [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`)

## Triggered By (1)

Events that fire this event:

- [Klingon Ship attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md) (`STH_federation_story.1015`) - via option 1 "The Klingons call for help."

## Triggers (2)

Events this event fires:

- [Federation Doctor arrives](https://www.stnewhorizons.org/ai/events/STH_federation_story.1017.md) (`STH_federation_story.1017`) - from option 1
- [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`) - from option 2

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
- depth 9: [Klingon Ship attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1015.md) (`STH_federation_story.1015`)
- depth 10: [Klingons call for aid](https://www.stnewhorizons.org/ai/events/STH_federation_story.1016.md) (`STH_federation_story.1016`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
