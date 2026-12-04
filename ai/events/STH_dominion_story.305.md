# Passage through the wormhole granted

- **Type:** Event
- **ID:** `STH_dominion_story.305`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.305](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.305)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Passage through the wormhole granted (text key `STH_dominion_story.305.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_dominionWar2` ([image](https://www.stnewhorizons.org/pictures/dominionWar2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Our Vorta diplomats have successfully been able secure us safe passage via the Wormhole in the Bajoran system. This will allow us to move our ships freely back and forth between the Alpha and Gamma Quadrants as the Jem'Hadar say, Victory is life.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Cardassia
  - Remember this globally as target *"cardassia_location_target"*

## Options (1)

1. Proceed with the invasion.

## Option 1 of 1: Proceed with the invasion.

Button text key: `STH_dominion_story.305.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"quadrant_invasion_gatekeeper_access_granted"* is set
  - Trigger event [STH_dominion_story.306](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) after 14 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"cardassian_union"* is set
  - Trigger event [STH_dominion_story.307](https://www.stnewhorizons.org/ai/events/STH_dominion_story.307.md) after 2 days
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - **Not:** Ship size is **Orbital Cannon**
  - Set fleet flag *"dominion_invasion_fleet"*
  - Set Location: Event Target:Cardassia Location Target
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - **Not:** Ship size is **Orbital Cannon**
  - Set fleet flag *"dominion_invasion_fleet"*
  - Set Location: Event Target:Cardassia Location Target
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - **Not:** Ship size is **Orbital Cannon**
  - Set fleet flag *"dominion_invasion_fleet"*
  - Set Location: Event Target:Cardassia Location Target
- **Pick a random owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
    - **Not:** Ship size is **Orbital Cannon**
  - Set fleet flag *"dominion_invasion_fleet"*
  - Set Location: Event Target:Cardassia Location Target
- ***Behind the scenes:***
  - **If the following is true:**
    - Is AI-controlled
  - **Then do:**
    - **Random Galaxy Planet:**
      - **Where:**
        - Has Carrier Flag: Founders Planet
      - Remember this globally as target *"cardassia_location_target"*
      - Dominion Ai Invasion Fleet 01: **yes**
    - Trigger event [STH_dominion_story.323](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md) after 8 days

### Triggers events

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.307.md) (`STH_dominion_story.307`)
- [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)

### Flags set

`dominion_invasion_fleet`

## Triggered By (1)

Events that fire this event:

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`) - via option 5 "We shall grant safe passage."

## Triggers (3)

Events this event fires:

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`) - from option 1
- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.307.md) (`STH_dominion_story.307`) - from option 1
- [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_tomed.2.md) (`STH_tomed.2`)
- depth 5: [Starfleet Security Report](https://www.stnewhorizons.org/ai/events/STH_tomed.3.md) (`STH_tomed.3`)
- depth 6: [Federation provocation](https://www.stnewhorizons.org/ai/events/STH_tomed.11.md) (`STH_tomed.11`)
- depth 7: [The Tomed Incident](https://www.stnewhorizons.org/ai/events/STH_tomed.12.md) (`STH_tomed.12`)
- depth 8: [`STH_utility_events.100`](https://www.stnewhorizons.org/ai/events/STH_utility_events.100.md)
- depth 9: [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`) <- **this event**

## Flags set by this event

`dominion_invasion_fleet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
