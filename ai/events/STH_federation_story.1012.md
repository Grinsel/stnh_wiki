# Federation Hospitality

- **Type:** Event
- **ID:** `STH_federation_story.1012`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1012](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1012)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** Federation Hospitality (text key `STH_federation_story.1012.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_good` ([image](https://www.stnewhorizons.org/pictures/diplomacy_good.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

Our Federation hosts treated us to a lavish meal in fine surroundings, treating us with the honour and respect that our leadership deserved.

Many did not believe our former foe would have the capability to show such respect, but it appears they were wrong.

**Condition** (this text is used if):

- Country flag *"vi_tuc_lavish_party"* is set

## Description variant 2 of 3

If that meal was the best the Federation has to offer then we should pity them, any Klingon field chef could prepare a more exciting meal that was on offer tonight.

However the company was pleasant enough and diplomatic courtesies were maintained.

**Condition** (this text is used if):

- Country flag *"vi_tuc_normal_party"* is set

## Description variant 3 of 3

What a disgusting experience that was the food was poor and the company was rude and disrespectful, if this is how the Federation treats honoured guests then perhaps we have made a mistake entering discussions with them.

**Condition** (this text is used if):

- Country flag *"vi_tuc_poor_party"* is set

## Options (2)

1. An excellent start to proceedings.
2. A poor way to start.

## Option 1 of 2: An excellent start to proceedings.

Button text key: `STH_federation_story.1012.a`

### Effects

- Apply opinion modifier *"opinion_very_small_boost"* towards Target "united federation of planets"
- **Add Trust:**
  - `amount = 15`
  - Who: Event Target:United Federation Of Planets
- ***Behind the scenes:***
  - Set country flag *"vi_tuc_reaction_good"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"vi_tuc_reaction_good"*
    - Trigger event [STH_federation_story.1013](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **+10 priority**
- **+4 priority**

### Triggers events

- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`)

### Flags set

`vi_tuc_reaction_good`

## Option 2 of 2: A poor way to start.

Button text key: `STH_federation_story.1012.b`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
- **Add Trust:**
  - `amount = -15`
  - Who: Event Target:United Federation Of Planets
- ***Behind the scenes:***
  - Set country flag *"vi_tuc_reaction_good"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"vi_tuc_reaction_good"*
    - Trigger event [STH_federation_story.1013](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`
- **+10 priority**

### Triggers events

- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`)

### Flags set

`vi_tuc_reaction_good`

## Triggered By (1)

Events that fire this event:

- [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`) - via option 1 "Prepare a lavish meal.", option 2 "Nothing too fancy.", option 3 "Scrape together some leftovers."

## Triggers (1)

Events this event fires:

- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1013.md) (`STH_federation_story.1013`) - from option 1, option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)
- depth 4: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)
- depth 5: [Guess who's coming to dinner?](https://www.stnewhorizons.org/ai/events/STH_federation_story.1011.md) (`STH_federation_story.1011`)
- depth 6: [Federation Hospitality](https://www.stnewhorizons.org/ai/events/STH_federation_story.1012.md) (`STH_federation_story.1012`) <- **this event**

## Flags set by this event

`vi_tuc_reaction_good`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
