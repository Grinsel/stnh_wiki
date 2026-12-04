# The Undiscovered Country

- **Type:** Event
- **ID:** `STH_federation_story.1053`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1053](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1053)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Undiscovered Country (text key `STH_federation_story.1053.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_khitomer1` ([image](https://www.stnewhorizons.org/pictures/KhitomerPlanet.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

With \[ufp_undiscovered_country_leader_rura_penthe.GetName\] safely back in the command chair and with the evidence of the plot against the Federation and Klingon Empire in hand, all that remains is to make best speed for Khitomer and expose this plot before it is too late.

**Condition** (this text is used if):

- Country flag *"rura_penthe_leader_saved"* is set

## Description variant 2 of 3

Attempting to pursade the Klingon and Federation leaders of a plot against them will be much more difficult without \[ufp_undiscovered_country_leader_rura_penthe.GetName\] but we must attempt it none the less. The future of both countries could we be at stake.

**Condition** (this text is used if):

- Country flag *"rura_penthe_leader_died"* is set

## Description variant 3 of 3

With evidence in hand of something suspicious going on at Khitomer, sending a ship to investigate the conference is the only logical course of action. Hopefully we can uncover whatever is going on at the summit before it is too late.

**Condition** (this text is used if):

- Country flag *"no_rura_penthe"* is set

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random system:**
  - **Where:**
    - **Any System Planet:**
      - Has Carrier Flag: Khitomer V
  - Set star flag *"khitomer_star"*
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Khitomer V
  - Remember this as target *"khitomer_planet"*

## Options (2)

1. Once more into the breach.
2. Once more into the breach.

## Option 1 of 2: Once more into the breach.

Button text key: `STH_federation_story.1053.a`

### Shows if

The option is only shown if:

- Is player-controlled
- **Any System:**
  - Star flag *"khitomer_star"* is set
  - Has Access Fleet: Root

### Effects

- **Enable special project:**
  - Name: The Khitomer Plot
  - Location: Event Target:Khitomer Planet

## Option 2 of 2: Once more into the breach.

Button text key: `STH_federation_story.1053.a`

### Shows if

The option is only shown if:

- Is player-controlled
- **Any System:**
  - Star flag *"khitomer_star"* is set
  - **Not:** Has Access Fleet: Root

### Effects

- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"rura_penthe_survivor"* is set
  - **The fleet:**
    - **Pick a random owned ship:**
      - **Where:**
        - Ship class is **Military Ship**
      - Trigger event [STH_federation_story.1035](https://www.stnewhorizons.org/ai/events/STH_federation_story.1035.md) after 15 days (random delay up to 5 days)

### Triggers events

- [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1035.md) (`STH_federation_story.1035`)

## Triggered By (3)

Events that fire this event:

- [`STH_federation_story.1029`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1029.md) - via its own effects (not a specific option)
- [Escape from Rura Penthe](https://www.stnewhorizons.org/ai/events/STH_federation_story.1031.md) (`STH_federation_story.1031`) - via option 1 "Onwards to Khitomer."
- [Rescue attempt fails](https://www.stnewhorizons.org/ai/events/STH_federation_story.1033.md) (`STH_federation_story.1033`) - via option 1 "Onwards to Khitomer."

## Triggers (1)

Events this event fires:

- [The Khitomer Conference](https://www.stnewhorizons.org/ai/events/STH_federation_story.1035.md) (`STH_federation_story.1035`) - from option 2

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 11.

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
- depth 11: [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1053.md) (`STH_federation_story.1053`) <- **this event**

## Flags set by this event

`khitomer_star`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
