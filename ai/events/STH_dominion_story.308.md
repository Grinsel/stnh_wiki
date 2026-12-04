# A Sacrifice of Angels

- **Type:** Event
- **ID:** `STH_dominion_story.308`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.308](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.308)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** A Sacrifice of Angels (text key `STH_dominion_story.308.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_dominionWar2` ([image](https://www.stnewhorizons.org/pictures/dominionWar2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

The time has come, the uneasy truce between the powers of the Alpha Quadrant and the master of the Gamma Quadrant is at an end. It is time to announce our intent and launch a full scale invasion of the Alpha and Beta Quadrants to bring them under the control of the Dominion. All major powers on that side of the wormhole will be put on notice that they should submit to the might of the Founders.

War has come.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Planet Cardassia
  - Remember this as target *"cardassia_location"*
  - Remember this globally as target *"cardassia_location_target"*
- **Pick a random country:**
  - **Where:**
    - **Any Situation:**
      - Is Situation Type: The Gamma Quadrant.
  - **Random Situation:**
    - **Where:**
      - Is Situation Type: The Gamma Quadrant.
    - Abort Situation: This
- **If the following is true:**
  - **For any country where:**
    - Country flag *"the_dominion"* is set
    - Is AI-controlled
- **Then do:**
  - **If the following is true:**
    - Country flag *"quadrant_invasion_chamberlin"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"the_dominion"* is set
      - Apply opinion modifier *"opinion_threat_order"* towards Target "quadrant invasion gatekeeper"
      - Apply opinion modifier *"opinion_threat_order"* towards Target "cardassian dom enemy"
      - **Pick a random owned fleet:**
        - **Where:**
          - **Not:** Ship size is **Orbital Cannon**
          - Ship class is **Military Ship**
          - Num Ships: at least 5
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - **Not:** Ship size is **Orbital Cannon**
          - Ship class is **Military Ship**
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - **Not:** Ship size is **Orbital Cannon**
          - Ship class is **Military Ship**
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - **Not:** Ship size is **Orbital Cannon**
          - Ship class is **Military Ship**
          - Num Ships: at least 1
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - Is Fleet Idle: **yes**
          - Ship class is **Military Ship**
          - **Not:** Ship size is **Orbital Cannon**
          - Num Ships: at least 1
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - Is Fleet Idle: **yes**
          - Ship class is **Military Ship**
          - **Not:** Ship size is **Orbital Cannon**
          - Num Ships: at least 1
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - **Not:** Ship size is **Orbital Cannon**
          - Ship class is **Military Ship**
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - **Not:** Ship size is **Orbital Cannon**
          - Ship class is **Military Ship**
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
  - **If the following is true:**
    - Country flag *"quadrant_invasion_prepare"* is set OR Country flag *"cardassian_union"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"the_dominion"* is set
      - **Pick a random owned fleet:**
        - **Where:**
          - Is Fleet Idle: **yes**
          - Ship class is **Military Ship**
          - **Not:** Ship size is **Orbital Cannon**
          - Num Ships: at least 5
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - Is Fleet Idle: **yes**
          - Ship class is **Military Ship**
          - **Not:** Ship size is **Orbital Cannon**
          - Num Ships: at least 1
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - Is Fleet Idle: **yes**
          - Ship class is **Military Ship**
          - **Not:** Ship size is **Orbital Cannon**
          - Num Ships: at least 1
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
  - **If the following is true:**
    - Country flag *"quadrant_invasion_war"* is set
  - **Then do:**
    - **Pick a random country:**
      - **Where:**
        - Country flag *"the_dominion"* is set
      - **Pick a random owned fleet:**
        - **Where:**
          - Is Fleet Idle: **yes**
          - Ship class is **Military Ship**
          - **Not:** Ship size is **Orbital Cannon**
          - Num Ships: at least 1
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - Is Fleet Idle: **yes**
          - Ship class is **Military Ship**
          - **Not:** Ship size is **Orbital Cannon**
          - Num Ships: at least 1
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
      - **Pick a random owned fleet:**
        - **Where:**
          - Is Fleet Idle: **yes**
          - Ship class is **Military Ship**
          - **Not:** Ship size is **Orbital Cannon**
          - Num Ships: at least 1
        - Set fleet flag *"dominion_invasion_fleet"*
        - Set Location: Event Target:Cardassia Location
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Remember this as target *"ufp_target"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"quadrant_invasion_target"* is set
  - Remember this globally as target *"quadrant_invasion_target"*
  - Trigger event [STH_dominion_story.310](https://www.stnewhorizons.org/ai/events/STH_dominion_story.310.md) after 4 days
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Quadrant Invasion Target
  - `days = 600`

## Options (1)

1. Time for war.

## Option 1 of 1: Time for war.

Button text key: `STH_dominion_story.308.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"the_dominion"* is set
  - Trigger event [STH_dominion_story.309](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) after 10 days
  - Trigger event [STH_dominion_story.323](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md) after 5 days
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Klingon Empire
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Romulan Star Empire
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Sona Command
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Ferengi Alliance
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Breen Confederacy
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Caitian Union
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Xepolite Guilds
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Tholian Assembly
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Ufp Target
  - `days = 600`
- **Add Casus Belli:**
  - Type: Cb Quadrant Invasion
  - Who: Event Target:Gorn Empire
  - `days = 600`
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Country flag *"alpha_beta_empire"* is set
    - Trigger event [STH_dominion_story.311](https://www.stnewhorizons.org/ai/events/STH_dominion_story.311.md) after 3 days
    - Set country flag *"quadrant_invasion_defender"* (600 days)
    - **Add Casus Belli:**
      - Type: Cb Quadrant Defender
      - Who: Event Target:The Dominion
      - `days = 700`

### Triggers events

- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`)
- [Favour the bold](https://www.stnewhorizons.org/ai/events/STH_dominion_story.311.md) (`STH_dominion_story.311`)
- [`STH_dominion_story.323`](https://www.stnewhorizons.org/ai/events/STH_dominion_story.323.md)

### Flags set

`quadrant_invasion_defender`

## Triggered By (2)

Events that fire this event:

- [Apocalypse Rising](https://www.stnewhorizons.org/ai/events/STH_dominion_story.302.md) (`STH_dominion_story.302`) - via option 6 "You are not welcome in our space."
- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`) - via option 1 "We look forward to peace.", option 2 "We shall keep an eye on you.", option 3 "We do not believe your lies!"

## Triggers (4)

Events this event fires:

- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.309.md) (`STH_dominion_story.309`) - from option 1
- [Favour the bold](https://www.stnewhorizons.org/ai/events/STH_dominion_story.310.md) (`STH_dominion_story.310`) - from the event's own effects (not a specific option)
- [Favour the bold](https://www.stnewhorizons.org/ai/events/STH_dominion_story.311.md) (`STH_dominion_story.311`) - from option 1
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
- depth 10: [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`) <- **this event**

## Flags set by this event

`dominion_invasion_fleet`, `quadrant_invasion_defender`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
