# Demons

- **Type:** Event
- **ID:** `STH_united_earth_story.202`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.202](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.202)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Demons (text key `STH_united_earth_story.202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terraPrime1` ([image](https://www.stnewhorizons.org/pictures/terraPrime1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The back alleys of \[root.Capital.GetName\]'s major cities have been safe for many decades since the formation of the \[root.GetName\]. Increasingly however, the presence of aliens on \[root.Capital.GetName\] has drawn the ire of reactionary elements of the native \[root.GetSpeciesName\] population.

Recently a \[alienCountry.GetSpeciesName\] corpse has been discovered mutilated in the European Alliance city of Manchester, following a wave of violence directed at the \[alienCountry.GetSpeciesNamePlural\]. The \[alienCountry.GetName\] authorities have expressed their alarm, with \[alienCountry.GetRulerTitle\] \[alienCountry.GetRulerName\] personally contacting \[root.GetRulerTitle\] \[root.GetRulerName\] to express the dismay of the \[alienCountry.GetSpeciesAdj\] people.

## Description variant 2 of 2

The back alleys of \[root.Capital.GetName\]'s major cities have been safe for many decades since the formation of the \[root.GetName\]. Increasingly however, the presence of aliens on \[root.Capital.GetName\] has drawn the ire of reactionary elements of the native \[root.GetSpeciesName\] population.

Recently a \[alienCountry.GetSpeciesName\] was found violently murdered in the African Confederation city of Mogadishu, following a wave of violence directed at non-\[root.GetSpeciesNamePlural\].

The \[alienCountry.GetName\] authorities have expressed their alarm, with \[alienCountry.GetRulerTitle\] \[alienCountry.GetRulerName\] personally contacting \[root.GetRulerTitle\] \[root.GetRulerName\] to express the dismay of the \[alienCountry.GetSpeciesAdj\] people.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"demons_crisis"*
- **Begin event chain:**
  - Event Chain: Terra Prime Chain
  - **Target:** ROOT
- **If the following is true:**
  - Country flag *"demons_europe"* is set
- **Then do:**
  - Remove country flag *"demons_europe"*

## Options (3)

1. Disregard the incident.
2. Investigate the incident.
3. Things like that will not be tolerated.

## Option 1 of 3: Disregard the incident.

Button text key: `STH_united_earth_story.202.a`

**Tooltip:** *These things happen sometimes. It was probably the alien's fault in the first place.* (key `STH_united_earth_story.202.a.tooltip`)

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.203](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.203.md) after 30 days (random delay up to 30 days)
  - **The capital planet:**
    - Apply modifier **"Enforcing Uniformity"** for 3600 days
    - **Random Owned Pop Group:**
      - **Where:**
        - Is the same species as Root -> Species
        - **Not:** Has **Xenophobe** ethic
      - **Pop Group Transfer Ethic:**
        - $CURRENT$: This
        - ETHOS: Xenophobe
        - +1 PERCENTAGE

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.203.md) (`STH_united_earth_story.203`)

## Option 2 of 3: Investigate the incident.

Button text key: `STH_united_earth_story.202.b`

**Tooltip:** *A crime should be punished no matter the circumstances.* (key `STH_united_earth_story.202.b.tooltip`)

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 25
- Has Energy Credits: Amount: at least 25

### Effects

- Gain Unity -25, Energy Credits -25
- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - Trigger event [STH_united_earth_story.204](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.204.md) after 20 days
- **Otherwise:**
  - **Enable special project:**
    - Name: Murder investigation
    - Location: Root.Capital Scope
    - Owner: Root
- ***Behind the scenes:***
  - **The capital planet:**
    - Apply modifier **"Alien Investigation"** for 3600 days

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.204.md) (`STH_united_earth_story.204`)

## Option 3 of 3: Things like that will not be tolerated.

Button text key: `STH_united_earth_story.202.c`

**Tooltip:** *We must not endanger the lives of our friends, allies and business partners from other worlds.* (key `STH_united_earth_story.202.c.tooltip`)

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 50
- Has Energy Credits: Amount: at least 100

### Effects

- Gain Unity -50, Energy Credits -100
- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - Trigger event [STH_united_earth_story.204](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.204.md) after 20 days
- **Otherwise:**
  - **Enable special project:**
    - Name: Murder investigation
    - Location: Root.Capital Scope
    - Owner: Root
- ***Behind the scenes:***
  - **The capital planet:**
    - Apply modifier **"Alien Investigation"** for 3600 days
    - Apply modifier **"Enforcing Diversity"** for 3600 days

### Triggers events

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.204.md) (`STH_united_earth_story.204`)

## Triggered By (1)

Events that fire this event:

- [`STH_united_earth_story.201`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.201.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.203.md) (`STH_united_earth_story.203`) - from option 1
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.204.md) (`STH_united_earth_story.204`) - from option 2, option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 22.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.5.md) (`theFederation.5`)
- depth 18: [Dreams of a Blue Planet](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.220.md) (`STH_united_earth_story.220`)
- depth 19: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.217.md) (`STH_united_earth_story.217`)
- depth 20: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.207.md) (`STH_united_earth_story.207`)
- depth 21: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.203.md) (`STH_united_earth_story.203`)
- depth 22: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.202.md) (`STH_united_earth_story.202`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `terra_prime_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_terraPrime7`
- **Source file:** `STH_united_earth_event_chains.txt`
- **Other events referring to it (4):** [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md) (`STH_united_earth_story.212`), [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.213.md) (`STH_united_earth_story.213`), [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.217.md) (`STH_united_earth_story.217`), [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.218.md) (`STH_united_earth_story.218`)

## Flags set by this event

`demons_crisis`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
