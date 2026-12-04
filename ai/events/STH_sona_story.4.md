# The Ba'ku mission has been approved

- **Type:** Event
- **ID:** `STH_sona_story.4`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.4](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.4)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** The Ba'ku mission has been approved (text key `STH_sona_story.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_briar_patch` ([image](https://www.stnewhorizons.org/pictures/baku_briar_patch.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

The response back on our proposal to launch the mission to reclaim Ba'ku has been approved.

We should begin preparation to appease our new partners, whilst working on our true goal to rid the planet of those who inhabit it and claim its riches & healing properties for ourselves.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Baku Homeworld
  - Remember this globally as target *"baku_planet"*

## Options (3)

1. Begin the operation.
2. Begin the operation.
3. Begin the operation.

## Option 1 of 3: Begin the operation.

Button text key: `STH_sona_story.4.a`

### Shows if

The option is only shown if:

- Is AI-controlled
- **For any country where:**
  - Country flag *"baku_planet_country"* is set
  - Is player-controlled

### Effects

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Baku Homeworld
  - Create Archaeological Site: Ba'ku Duck Blind Mission

## Option 2 of 3: Begin the operation.

Button text key: `STH_sona_story.4.a`

### Shows if

The option is only shown if:

- Is player-controlled
- **For any country where:**
  - Country flag *"baku_planet_country"* is set
  - Is AI-controlled

### Effects

- **Enable special project:**
  - Name: The Ba'ku Project
  - Location: Event Target:Baku Planet

## Option 3 of 3: Begin the operation.

Button text key: `STH_sona_story.4.a`

### Shows if

The option is only shown if:

- Is AI-controlled
- **For any country where:**
  - Country flag *"baku_planet_country"* is set
  - Is AI-controlled

### Effects

- Trigger event [STH_sona_story.19](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md) after 20 days

### Triggers events

- [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)

## Triggered By (1)

Events that fire this event:

- [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`) - via option 4 "We shall engage in a joint venture."

## Triggers (1)

Events this event fires:

- [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md) - from option 3

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
