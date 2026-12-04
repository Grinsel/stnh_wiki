# Harvest the Planet

- **Type:** Event
- **ID:** `STH_sona_story.17`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.17](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Harvest the Planet (text key `STH_sona_story.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bakucollector` ([image](https://www.stnewhorizons.org/pictures/bakucollector.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

Our agents on Ba'ku have stopped reporting in, but we have managed to intercept a message from one of our 'allies' scientists.

It appears they have been taken hostage by someone who has suddenly grown a conscience. A fleet is inbound to deal with the situation, but it is clear that this operation has just become more complicated, we should prepare a fleet to backup our team within the Briar Patch.

## Options (1)

1. Destroy that wretched world.

## Option 1 of 1: Destroy that wretched world.

Button text key: `STH_sona_story.17.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"baku_planet_country"* is set
  - Trigger event [STH_sona_story.18](https://www.stnewhorizons.org/ai/events/STH_sona_story.18.md)
- **Create Ambient Object:**
  - Type: Son'a Metaphasic Radiation
  - Location: Event Target:Baku Planet
  - **Entity Offset:**
    - `min = 10`
    - `max = 20`
  - **Entity Offset Height:**
    - `min = -9`
    - `max = -11`
- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Baku Homeworld
  - **Every Owned Pop Group:**
    - Kill Single Pop: **yes**
  - Change Pc: Broken Planet
- **Every Owned Pop Group:**
  - **Where:**
    - Species class is **Humanoid**
  - **Modify Species:**
    - Species: Event Target:SonaSpecies
    - Base: Event Target:SonaSpecies
    - Gain trait: **Metaphasic Radiation Treatment**
    - Change Scoped Species: **yes**
- **Give Technology:**
  - Tech: Advance Son'a Ship construction
  - Message: **yes**

### Triggers events

- [Metaphasic Collection Begins](https://www.stnewhorizons.org/ai/events/STH_sona_story.18.md) (`STH_sona_story.18`)

## Triggered By (1)

Events that fire this event:

- [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`) - via option 1 "Relocate to our capital.", option 2 "Relocate to \[bakuPlanet2.GetName\].", option 3 "Relocate to \[bakuPlanet3.GetName\].", option 4 "Relocate to \[bakuPlanet4.GetName\]."

## Triggers (1)

Events this event fires:

- [Metaphasic Collection Begins](https://www.stnewhorizons.org/ai/events/STH_sona_story.18.md) (`STH_sona_story.18`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 6.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)
- depth 6: [Harvest the Planet](https://www.stnewhorizons.org/ai/events/STH_sona_story.17.md) (`STH_sona_story.17`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
