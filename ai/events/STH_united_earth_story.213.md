# Demons

- **Type:** Event
- **ID:** `STH_united_earth_story.213`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.213](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.213)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** Demons (text key `STH_united_earth_story.213.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_terraPrime5` ([image](https://www.stnewhorizons.org/pictures/terraPrime5.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Following the recent events John Paxton has set up an independent government on Mars, forcing every non-\[root.GetSpeciesName\] to leave the planet. Perhaps, it is still possible to bridge the differences between \[root.capital.GetName\] and Mars, but for now humanity remains divided.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"demons_crisis"*
- **Create a new country:**
  - Name: Terra Prime
  - Authority: Oligarchic
  - **Civics:**
    - Civic: Mining Guilds
    - Civic: Drive for Self Improvement
  - Origin: Habitual Origins
  - Species: Event Target:HumanSpecies
  - Ship Prefix: USS
  - Type: Primitive
  - **Ethos:**
    - Ethic: Xenophobe
    - Ethic: Pacifist
    - Ethic: Egalitarian
  - **Flag:**
    - **Icon:**
      - Category: Trek
      - File: UnitedEarth.Dds
    - **Background:**
      - Category: Backgrounds
      - File: Circle.Dds
    - **Colors:**
      - customcolor1702
      - black
      - null
      - null
  - Name List: Human
  - Ignore Initial Colony Error: **yes**
  - **Effect:**
    - Set country flag *"terra_prime_mars"*
    - Set country flag *"sth_event_country"*
    - Remember this globally as target *"terraPrimeMars"*
    - Set country flag *"warpcapable_age"*
    - Set Pre Ftl Age: Warp-capable Age
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Sol Mars
  - Transfer ownership to: Target "terraPrimeMars"
  - **Create Pop Group:**
    - Species: Event Target:HumanSpecies
- **Target "terraPrimeMars":**
  - Establish Communications No Message: Root
  - **Every Owned Pop Group:**
    - **Where:**
      - **Not:** Species class is **Humanoid**
    - Kill Single Pop: **yes**

## Options (1)

1. Divided we stand.

## Option 1 of 1: Divided we stand.

Button text key: `STH_united_earth_story.213.a`

**Tooltip:** *Diplomatic mission to reintegrate \[mars.GetName\] is now available.* (key `STH_united_earth_story.213.a.tooltip`)

### Effects

- End event chain: *"terra_prime_chain"*

## Triggered By (2)

Events that fire this event:

- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.208.md) (`STH_united_earth_story.208`) - via option 2 "Settle a status quo."
- [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.210.md) (`STH_united_earth_story.210`) - via option 2 "Settle a status quo."

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 21.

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
- depth 19: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md) (`STH_united_earth_story.212`)
- depth 20: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.208.md) (`STH_united_earth_story.208`)
- depth 21: [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.213.md) (`STH_united_earth_story.213`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `terra_prime_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_terraPrime7`
- **Source file:** `STH_united_earth_event_chains.txt`
- **Other events referring to it (4):** [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.202.md) (`STH_united_earth_story.202`), [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.212.md) (`STH_united_earth_story.212`), [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.217.md) (`STH_united_earth_story.217`), [Demons](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.218.md) (`STH_united_earth_story.218`)

## Flags set by this event

`sth_event_country`, `terra_prime_mars`, `warpcapable_age`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
