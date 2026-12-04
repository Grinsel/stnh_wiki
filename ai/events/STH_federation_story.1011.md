# Guess who's coming to dinner?

- **Type:** Event
- **ID:** `STH_federation_story.1011`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1011](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1011)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Guess who's coming to dinner? (text key `STH_federation_story.1011.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_good` ([image](https://www.stnewhorizons.org/pictures/diplomacy_good.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

General Chang, Lady Azetbur and Chancellor \[vi_tuc_klingons.GetRulerName\] have arrived onboard and are expecting to be treated as honoured guests as we begin diplomatic discussions.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Remember this as target *"vi_tuc_klingons"*

## Options (3)

1. Prepare a lavish meal.
2. Nothing too fancy.
3. Scrape together some leftovers.

## Option 1 of 3: Prepare a lavish meal.

Button text key: `STH_federation_story.1011.a`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 500
- Has Food: Amount: at least 100
- Has Unity: Amount: at least 45

### Effects

- Gain Energy Credits -500, Food -100, Unity -45
- Set country flag *"vi_tuc_lavish_party"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Set country flag *"vi_tuc_lavish_party"*
  - Apply opinion modifier *"opinion_very_small_boost"* towards Target "united federation of planets"
  - Trigger event [STH_federation_story.1012](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **+10 priority**

### Triggers events

- [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)

### Flags set

`vi_tuc_lavish_party`

## Option 2 of 3: Nothing too fancy.

Button text key: `STH_federation_story.1011.b`

### Requires

The option can only be picked if:

- Has Energy Credits: Amount: at least 500
- Has Food: Amount: at least 100
- Has Unity: Amount: at least 45

### Effects

- Gain Energy Credits -500, Food -100, Unity -45
- Set country flag *"vi_tuc_normal_party"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Set country flag *"vi_tuc_normal_party"*
  - Apply opinion modifier *"opinion_very_small_boost"* towards Target "united federation of planets"
  - Trigger event [STH_federation_story.1012](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **+10 priority**

### Triggers events

- [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)

### Flags set

`vi_tuc_normal_party`

## Option 3 of 3: Scrape together some leftovers.

Button text key: `STH_federation_story.1011.c`

### Effects

- Set country flag *"vi_tuc_poor_party"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Set country flag *"vi_tuc_poor_party"*
  - Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
  - Trigger event [STH_federation_story.1012](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md)

### Triggers events

- [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`)

### Flags set

`vi_tuc_poor_party`

## Triggered By (1)

Events that fire this event:

- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`) - via option 1 "Beam over."

## Triggers (1)

Events this event fires:

- [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`) <- **this event**

## Flags set by this event

`vi_tuc_lavish_party`, `vi_tuc_normal_party`, `vi_tuc_poor_party`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
