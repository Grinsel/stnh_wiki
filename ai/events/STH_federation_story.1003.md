# A Brave New World

- **Type:** Event
- **ID:** `STH_federation_story.1003`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1003](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1003)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** A Brave New World (text key `STH_federation_story.1003.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `earth_room` ([image](https://www.stnewhorizons.org/pictures/earth_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Greetings Admiral \[fed_undiscovered_leader.GetName\] we have recieved a diplomatic invitation from the Klingon Empire, a chance for lasting peace between our worlds.

The Empire needs our help and we require peace and a future where we can call the Klingons allies. Rendevouz with the Klingon Chancellor and pave a way for lasting peace.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 100`
      - Is Hero: **yes**
    - **Modifier:**
      - `add = 1000`
      - Leader flag *"jamesKirk"* is set
  - Remember this as target *"fed_undiscovered_leader"*
  - Set leader flag *"fed_undiscovered_leader"*

## Options (1)

1. Prepare to depart.

## Option 1 of 1: Prepare to depart.

Button text key: `STH_federation_story.1003.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1005](https://www.stnewhorizons.org/ai/events/STH_federation_story.1005.md) after 2 days
  - Trigger event [STH_federation_story.1010](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) after 10 days

### Triggers events

- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1005.md) (`STH_federation_story.1005`)
- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`)

## Triggered By (1)

Events that fire this event:

- [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`) - via option 1 "Arrange the meeting.", option 2 "Arrange the meeting."

## Triggers (2)

Events this event fires:

- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1005.md) (`STH_federation_story.1005`) - from option 1
- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1010.md) (`STH_federation_story.1010`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`) <- **this event**

## Flags set by this event

`fed_undiscovered_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
