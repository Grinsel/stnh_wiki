# Mine the Wormhole?

- **Type:** Event
- **ID:** `STH_dominion_story.324`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.324](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.324)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Mine the Wormhole? (text key `STH_dominion_story.324.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Greetings, I am \[selected_leader.GetName\] the situation at the wormhole grows more desperate each day as the Dominion sends more and more troops through the wormhole to reinforce Cardassia. Soon we shall have lost any potential war before it even starts. However we have a 3rd option, mine the wormhole and prevent more troops reaching the Alpha Quadrant, it maybe our ownly hope.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 10000`
      - Leader flag *"benjaminsisko"* is set
    - **Modifier:**
      - `factor = 5`
      - Leader flag *"kiranerys"* is set
    - **Modifier:**
      - `factor = 4`
      - Leader flag *"rom"* is set
    - **Modifier:**
      - `factor = 4`
      - Leader flag *"milesobrien"* is set
    - **Modifier:**
      - `factor = 2`
      - Leader flag *"jeanlucPicard"* is set
  - Remember this as target *"selected_leader"*

## Options (3)

1. What would this entail?
2. Mine the wormhole!
3. There must be another way.

## Option 1 of 3: What would this entail?

Button text key: `STH_dominion_story.324.a`

### Effects

- *Dialog only - no gameplay effects*
- **Response text:** Self replicaing cloaked mines could hold back and block passage through the Wormhole for a limited period of time.

## Option 2 of 3: Mine the wormhole!

Button text key: `STH_dominion_story.324.b`

### Effects

- Gain Alloys -500, Influence -100, Unity -50
- Set global flag *"bajoran_wormhole_mined"*

### Flags set

`bajoran_wormhole_mined`

## Option 3 of 3: There must be another way.

Button text key: `STH_dominion_story.324.c`

## Triggered By (1)

Events that fire this event:

- [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`) - via option 1 "We look forward to peace.", option 2 "We shall keep an eye on you.", option 3 "We do not believe your lies!"

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 11: [A Time to Stand](https://www.stnewhorizons.org/ai/events/STH_dominion_story.306.md) (`STH_dominion_story.306`)
- depth 12: [Mine the Wormhole?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.324.md) (`STH_dominion_story.324`) <- **this event**

## Flags set by this event

`bajoran_wormhole_mined`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
