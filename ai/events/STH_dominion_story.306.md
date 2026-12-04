# A Time to Stand

- **Type:** Event
- **ID:** `STH_dominion_story.306`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.306](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.306)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** A Time to Stand (text key `STH_dominion_story.306.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Greeting \[Root.GetRulerTitle\] you may have heard that our fleets have secured access to the Alpha Quadrant and you maybe concerned given your recent history with our ally Cardassia. We want to assure you our fleets are only here to provide protection and much needed morale support for our friends.

We mean you no hard and only wish to co-exist peacefully with our neighbours and friends on this side of the wormhole.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this globally as target *"quadrant_invaquadrant_invasion_target"*
- Set country flag *"quadrant_invasion_target"*

## Options (3)

1. We look forward to peace.
2. We shall keep an eye on you.
3. We do not believe your lies!

## Option 1 of 3: We look forward to peace.

Button text key: `STH_dominion_story.306.a`

### Effects

- **Response text:** As do we...
- Set country flag *"quadrant_invasion_chamberlin"*
- Set global flag *"dominion_war_free_passage"*
- Trigger event [STH_dominion_story.307](https://www.stnewhorizons.org/ai/events/STH_dominion_story.307.md) after 3 days
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_story.308](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) after 14 days (random delay up to 5 days)
    - Set country flag *"quadrant_invasion_chamberlin"*
  - Trigger event [STH_dominion_story.324](https://www.stnewhorizons.org/ai/events/STH_dominion_story.324.md) after 6 days (random delay up to 1 days)

### Triggers events

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.307.md) (`STH_dominion_story.307`)
- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- [Mine the Wormhole?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.324.md) (`STH_dominion_story.324`)

### Flags set

`dominion_war_free_passage`, `quadrant_invasion_chamberlin`

## Option 2 of 3: We shall keep an eye on you.

Button text key: `STH_dominion_story.306.b`

### Effects

- **Response text:** Whatever do you mean?
- Set country flag *"quadrant_invasion_prepare"*
- Set global flag *"dominion_war_stall"*
- Trigger event [STH_dominion_story.307](https://www.stnewhorizons.org/ai/events/STH_dominion_story.307.md) after 3 days
- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Trigger event [STH_dominion_story.230](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) after 30 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_story.308](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) after 14 days (random delay up to 5 days)
    - Set country flag *"quadrant_invasion_prepare"*
    - Apply opinion modifier *"opinion_threat_order"* towards Target "quadrant invasion gatekeeper"
    - Apply opinion modifier *"opinion_threat_order"* towards Target "cardassian dom enemy"
  - Trigger event [STH_dominion_story.324](https://www.stnewhorizons.org/ai/events/STH_dominion_story.324.md) after 6 days (random delay up to 1 days)

### Triggers events

- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.307.md) (`STH_dominion_story.307`)
- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- [Mine the Wormhole?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.324.md) (`STH_dominion_story.324`)

### Flags set

`dominion_war_stall`, `quadrant_invasion_prepare`

## Option 3 of 3: We do not believe your lies!

Button text key: `STH_dominion_story.306.c`

### Effects

- **Response text:** So be it...
- Set country flag *"quadrant_invasion_war"*
- Set global flag *"dominion_war_no_bs"*
- Trigger event [STH_dominion_story.307](https://www.stnewhorizons.org/ai/events/STH_dominion_story.307.md) after 3 days
- ***Behind the scenes:***
  - **Target "romulan star empire":**
    - Trigger event [STH_dominion_story.230](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) after 30 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"the_dominion"* is set
    - Trigger event [STH_dominion_story.308](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) after 5 days (random delay up to 2 days)
    - Set country flag *"quadrant_invasion_war"*
    - Apply opinion modifier *"opinion_threat_order"* towards Target "quadrant invasion gatekeeper"
    - Apply opinion modifier *"opinion_threat_order"* towards Target "cardassian dom enemy"
  - Trigger event [STH_dominion_story.324](https://www.stnewhorizons.org/ai/events/STH_dominion_story.324.md) after 6 days (random delay up to 1 days)

### Triggers events

- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`)
- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.307.md) (`STH_dominion_story.307`)
- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`)
- [Mine the Wormhole?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.324.md) (`STH_dominion_story.324`)

### Flags set

`dominion_war_no_bs`, `quadrant_invasion_war`

## Triggered By (1)

Events that fire this event:

- [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`) - via option 1 "Proceed with the invasion."

## Triggers (4)

Events this event fires:

- [Tal Shiar Report](https://www.stnewhorizons.org/ai/events/STH_dominion_story.230.md) (`STH_dominion_story.230`) - from option 2, option 3
- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.307.md) (`STH_dominion_story.307`) - from option 1, option 2, option 3
- [A Sacrifice of Angels](https://www.stnewhorizons.org/ai/events/STH_dominion_story.308.md) (`STH_dominion_story.308`) - from option 1, option 2, option 3
- [Mine the Wormhole?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.324.md) (`STH_dominion_story.324`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 11.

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
- depth 10: [Passage through the wormhole granted](https://www.stnewhorizons.org/ai/events/STH_dominion_story.305.md) (`STH_dominion_story.305`)
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`) <- **this event**

## Flags set by this event

`dominion_war_free_passage`, `dominion_war_no_bs`, `dominion_war_stall`, `quadrant_invasion_chamberlin`, `quadrant_invasion_prepare`, `quadrant_invasion_target`, `quadrant_invasion_war`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
