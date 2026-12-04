# General Chang

- **Type:** Event
- **ID:** `STH_federation_story.1002`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1002](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.1002)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** General Chang (text key `STH_federation_story.1002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `klingon_room` ([image](https://www.stnewhorizons.org/pictures/klingon_room.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

Hail Chancellor, I am General Chang! I have fought many battles against these Federation and I feel I know them better than any warrior in the Empire. I volunteer to escort you on this mission. On my honour you will be save my lord.

## Trigger Conditions

The event can only fire if:

- **Not:** Is at war with Target "united federation of planets"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Undiscovered Meet Up
  - Remember this as target *"undiscovered_meet_up"*
- **Pick a random owned fleet:**
  - **Where:**
    - Is In Combat: **no**
    - Ship class is **Military Ship**
  - Assign leader: Target "ChangLeader"
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"ChangLeader"* is set
  - Gain trait: **Leader is Escorting a Diplomat**

## Options (3)

1. Arrange the meeting.
2. Arrange the meeting.
3. Arrange the meeting.

## Option 1 of 3: Arrange the meeting.

Button text key: `STH_federation_story.1002.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- **Enable special project:**
  - Name: Peace Talks
  - Location: Event Target:Undiscovered Meet Up
- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1003](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) after 3 days (random delay up to 2 days)

### Triggers events

- [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)

## Option 2 of 3: Arrange the meeting.

Button text key: `STH_federation_story.1002.a`

### Shows if

The option is only shown if:

- Is AI-controlled
- **For any country where:**
  - Country flag *"united_federation_of_planets"* is set
  - Is AI-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1003](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) after 3 days (random delay up to 2 days)

### Triggers events

- [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`)

## Option 3 of 3: Arrange the meeting.

Button text key: `STH_federation_story.1002.a`

### Shows if

The option is only shown if:

- Is AI-controlled
- **For any country where:**
  - Country flag *"united_federation_of_planets"* is set
  - Is player-controlled

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_federation_story.1004](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) after 3 days (random delay up to 2 days)

### Triggers events

- [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) (`STH_federation_story.1004`)

## Triggered By (1)

Events that fire this event:

- [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`) - via option 1 "An interesting proposal."

## Triggers (2)

Events this event fires:

- [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1003.md) (`STH_federation_story.1003`) - from option 1, option 2
- [A Brave New World](https://www.stnewhorizons.org/ai/events/STH_federation_story.1004.md) (`STH_federation_story.1004`) - from option 3

## Event Chain

Part of a chain of 49 events linked by triggering. Chain start: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_federation_story.1000`](https://www.stnewhorizons.org/ai/events/STH_federation_story.1000.md)
- depth 1: [A new beginning for the Empire](https://www.stnewhorizons.org/ai/events/STH_federation_story.1001.md) (`STH_federation_story.1001`)
- depth 2: [General Chang](https://www.stnewhorizons.org/ai/events/STH_federation_story.1002.md) (`STH_federation_story.1002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
