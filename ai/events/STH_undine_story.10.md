# New bio-sculpting method found

- **Type:** Event
- **ID:** `STH_undine_story.10`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.10](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** New bio-sculpting method found (text key `STH_undine_story.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_undinePlanet1` ([image](https://www.stnewhorizons.org/pictures/undine.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

Our scientists have come back with some exciting information having studied the Advendinus corpses. It appears that a substance they secrete has the ability to manipulate large collections of biomass and produce a planetary surface that could sustain an Undine colony.

We should conclude the research on this new technology and use it on the damaged world of Schima, which was abandoned and left to revert when the great divide occured.

## Trigger Conditions

The event can only fire if:

- Is player-controlled
- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"undine_masters_of_the_realm_1"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Undine Schima
  - Remember this as target *"schima_poi"*

## Options (1)

1. Research the tech and recolonise Schima.

## Option 1 of 1: Research the tech and recolonise Schima.

Button text key: `STH_undine_story.10.a`

### Effects

- Add Research Option: Bio-World Creation
- **Begin event chain:**
  - Event Chain: Mysterious Shima Chain
- **Create a point of interest:**
  - Id: Undine Planet Poi.1
  - Name: The mysterious world of Schima
  - Desc: The secret to progressing the mystery of Fluidic space can be found by terraforming and colonising this planet.
  - Event Chain: Mysterious Shima Chain
  - Location: Event Target:Schima Poi
- **Add Tech Progress:**
  - Tech: Bio-World Creation
  - +0.25 Progress

## Triggered By (2)

Events that fire this event:

- [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`) - via option 1 "Examine the remains."
- [`STH_undine_story.3000`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3000.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_undine_story.1`](https://www.stnewhorizons.org/ai/events/STH_undine_story.1.md)
- depth 1: [Parasitic Lifeforms detected](https://www.stnewhorizons.org/ai/events/STH_undine_story.2.md) (`STH_undine_story.2`)
- depth 2: [Lifeforms eradicated](https://www.stnewhorizons.org/ai/events/STH_undine_story.4.md) (`STH_undine_story.4`)
- depth 3: [New bio-sculpting method found](https://www.stnewhorizons.org/ai/events/STH_undine_story.10.md) (`STH_undine_story.10`) <- **this event**
- depth 3: [`STH_undine_story.3`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3.md)
- depth 4: [`STH_undine_story.3000`](https://www.stnewhorizons.org/ai/events/STH_undine_story.3000.md)

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `mysterious_shima_chain`

- **Title:** none in the data
- **Counters:** `worlds_colonised` (goal 1)
- **Picture:** `sth_GFX_evt_undinePlanet1`
- **Source file:** `STH_undine_event_chains.txt`

## Flags set by this event

`undine_masters_of_the_realm_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
