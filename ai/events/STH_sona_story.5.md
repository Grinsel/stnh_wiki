# The Ba'ku mission has been rejected

- **Type:** Event
- **ID:** `STH_sona_story.5`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.5](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** The Ba'ku mission has been rejected (text key `STH_sona_story.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_briar_patch` ([image](https://www.stnewhorizons.org/pictures/baku_briar_patch.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

Those short-sighted old fools have rejected our offer to send a joint force to Ba'ku, leaving us with two options should we wish to claim immortality for ourselves.

We take the planet by force or accept our fate.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Baku Homeworld
  - Remember this as target *"baku_planet"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"baku_planet_country"* is set
  - Remember this as target *"baku_planet_country"*

## Options (2)

1. We take the planet by force.
2. We take the planet by force.

## Option 1 of 2: We take the planet by force.

Button text key: `STH_sona_story.5.a`

### Effects

- Apply opinion modifier *"opinion_outraged"* towards Target "baku planet country"

## Option 2 of 2: We take the planet by force.

Button text key: `STH_sona_story.5.a`

### Effects

- **Declare War:**
  - **Target:** event_target:baku_planet_country
  - Attacker War Goal: Wg Conquest

## Triggered By (2)

Events that fire this event:

- [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`) - via option 5 "We will not be working with you Adhar."
- [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been rejected](https://www.stnewhorizons.org/ai/events/STH_sona_story.5.md) (`STH_sona_story.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
