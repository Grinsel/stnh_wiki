# A new beginning for the Empire

- **Type:** Event
- **ID:** `STH_federation_story.1001`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1001](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1001)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** A new beginning for the Empire (text key `STH_federation_story.1001.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Greetings my Chancellor, I am Azetbur of House Makok, I come before the high council with a grave warning, but also a solution.

The destruction of Praxis has left our homeworld in grave danger from the debris that falls towards our home and threatens our atmosphere. Klingons make fine warriors but poor scientists, but solution lies with our former enermies, the United Federation of Planets, for they have the technology to save our world.

## Trigger Conditions

The event can only fire if:

- **Not:** Is at war with Target "united federation of planets"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - **Begin event chain:**
    - Event Chain: Undiscovered Country Event Chain
- **Pick a random country:**
  - **Where:**
    - Country flag *"klingon_empire"* is set
  - **Create a new leader:**
    - Class: Official
    - Species: Event Target:KlingonSpecies
    - Name: Azetbur
    - Gender: Female
    - +30 Set Age
    - +3 Skill
    - **Traits:**
      - Trait: Reformer
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"AzetburLeader"*
      - Kdf Hero Recruit Message: **yes**
  - **The newly created leader:**
    - Remember this globally as target *"AzetburLeader"*
  - **Create a new leader:**
    - Class: Commander
    - Species: Event Target:KlingonSpecies
    - Name: Chang
    - Gender: Male
    - +55 Set Age
    - +4 Skill
    - **Traits:**
      - Trait: Order of Kahless
      - Trait: Glory Seeker
    - **Effect:**
      - Recruitable: **no**
      - Recruitable: **yes**
      - Set leader flag *"ChangLeader"*
      - Kdf Hero Recruit Message: **yes**
      - Change Leader Portrait: CharChang
  - **The newly created leader:**
    - Remember this globally as target *"ChangLeader"*
  - **Pick a random owned fleet:**
    - **Where:**
      - **Not:** The leader exists
      - Ship class is **Military Ship**
    - Assign leader: Target "ChangLeader"
- **Pick a random system:**
  - **Where:**
    - **Any Neighbor System:**
      - Is owned by Target "united federation of planets"
  - **Random System Planet:**
    - **Where:**
      - Is not a colony
    - **The planet:**
      - Set Carrier Flag: Undiscovered Meet Up
    - Remember this globally as target *"undiscovered_meet_up"*
- **If the following is true:**
  - **Not:** Target "undiscovered meet up" exists
- **Then do:**
  - **Pick a random owned planet:**
    - **Where:**
      - Is not a colony
      - Is not the capital
    - **The planet:**
      - Set Carrier Flag: Undiscovered Meet Up
    - Remember this globally as target *"undiscovered_meet_up"*

## Options (2)

1. An interesting proposal.
2. You insult us.

## Option 1 of 2: An interesting proposal.

Button text key: `STH_federation_story.1001.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_story.1002](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) after 20 days (random delay up to 10 days)

### Triggers events

- [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`)

## Option 2 of 2: You insult us.

Button text key: `STH_federation_story.1001.b`

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

## Triggered By (1)

Events that fire this event:

- [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`) - from option 1

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `undiscovered_country_event_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_klingonTMPEra`
- **Source file:** `STH_federation_event_chains.txt`
- **Other events referring to it (7):** [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) (`STH_federation_story.1004`), [Assassination attempt prevented](https://www.stnewhorizons.org/ai/events/STH_federation_story.1025.md) (`STH_federation_story.1025`), [Klingons Attacked](https://www.stnewhorizons.org/ai/events/STH_federation_story.1026.md) (`STH_federation_story.1026`), [Will there be peace](https://www.stnewhorizons.org/ai/events/STH_federation_story.1047.md) (`STH_federation_story.1047`), [Klingon's Reject the Accords](https://www.stnewhorizons.org/ai/events/STH_federation_story.1048.md) (`STH_federation_story.1048`), [Khitomer Accords Signed](https://www.stnewhorizons.org/ai/events/STH_federation_story.1049.md) (`STH_federation_story.1049`), [Federation refuse to help](https://www.stnewhorizons.org/ai/events/STH_federation_story.1051.md) (`STH_federation_story.1051`)

## Flags set by this event

`AzetburLeader`, `ChangLeader`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
