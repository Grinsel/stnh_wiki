# A Brave New World

- **Type:** Event
- **ID:** `STH_federation_story.1004`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1004](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1004)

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

- **Begin event chain:**
  - Event Chain: Undiscovered Country Event Chain
- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: **yes**
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `add = 1000`
      - Leader flag *"jamesKirk"* is set
    - **Modifier:**
      - `add = 100`
      - Is Hero: **yes**
  - Remember this as target *"fed_undiscovered_leader"*
  - Set leader flag *"fed_undiscovered_leader"*
  - Gain trait: **Leader is Escorting a Diplomat**
- **Random Controlled Planet:**
  - **Where:**
    - **The star system:**
      - **Any Neighbor System:**
        - Is owned by Target "klingon empire"
  - **The planet:**
    - Set Carrier Flag: Undiscovered Meet Up Fed
  - Remember this globally as target *"undiscovered_meet_up_fed"*
- **If the following is true:**
  - **Not:** Target "undiscovered meet up fed" exists
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is not a colony
      - Is not the capital
    - **The planet:**
      - Set Carrier Flag: Undiscovered Meet Up Fed
    - Remember this globally as target *"undiscovered_meet_up_fed"*

## Options (1)

1. Prepare to depart.

## Option 1 of 1: Prepare to depart.

Button text key: `STH_federation_story.1003.a`

### Effects

- **Enable special project:**
  - Name: Peace Talks
  - Location: Event Target:Undiscovered Meet Up Fed
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - Trigger event [STH_federation_story.1005](https://www.stnewhorizons.org/ai/events/STH_federation_story.1005.md) after 2 days

### Triggers events

- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1005.md) (`STH_federation_story.1005`)

## Triggered By (1)

Events that fire this event:

- [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`) - via option 3 "Arrange the meeting."

## Triggers (1)

Events this event fires:

- [The Undiscovered Country](https://www.stnewhorizons.org/ai/events/STH_federation_story.1005.md) (`STH_federation_story.1005`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)
- depth 3: [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) (`STH_federation_story.1004`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `undiscovered_country_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_klingonTMPEra`
- **Source file:** `STH_federation_event_chains.txt`
- **Other events referring to it (7):** [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`), [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`), [Klingons Attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md) (`STH_federation_story.1026`), [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`), [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`), [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`), [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`)

## Flags set by this event

`fed_undiscovered_leader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
