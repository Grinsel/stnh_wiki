# To satisfy the demands of a large one...

- **Type:** Event
- **ID:** `STH_sona_story.21`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.21](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.21)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** To satisfy the demands of a large one... (text key `STH_sona_story.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_planet` ([image](https://www.stnewhorizons.org/pictures/baku_planet.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description

Having ignored previous instructions to return to the nearest Starbase \[insurrection_leader2.GetName\] takes a skeleton crew to the planet's surface in a bid to protect the Ba'ku villagers from being forcibly relocated.

Seeing two main options ahead of them, either abandoning the village to keep as many Ba'ku as safe as possible or digging in and fortifying the village and buying time for \[insurrection_ship2.GetName\] to spread the word about what is happening on Ba'ku.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **The owner:**
    - Is AI-controlled
- **Then do:**
  - **The fleet:**
    - Set Location: Event Target:Baku Planet
- Remember this as target *"insurrection_ship2"*

## Options (2)

1. Escape to the mountains.
2. Defend the Village.

## Option 1 of 2: Escape to the mountains.

Button text key: `STH_sona_story.21.a`

### Effects

- ***Behind the scenes:***
  - **The fleet:**
    - **The leader:**
      - +50 Add Experience
  - Trigger event [STH_sona_story.22](https://www.stnewhorizons.org/ai/events/STH_sona_story.22.md)

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [Escape to the mountains](https://www.stnewhorizons.org/ai/events/STH_sona_story.22.md) (`STH_sona_story.22`)

## Option 2 of 2: Defend the Village.

Button text key: `STH_sona_story.21.b`

### Effects

- **The fleet:**
  - **The leader:**
    - +60 Add Experience
- ***Behind the scenes:***
  - **The fleet:**
    - **The leader:**
      - +30 Add Experience
  - Trigger event [STH_sona_story.23](https://www.stnewhorizons.org/ai/events/STH_sona_story.23.md)

### Triggers events

- [Definitely feeling aggressive tendencies, sir!](https://www.stnewhorizons.org/ai/events/STH_sona_story.23.md) (`STH_sona_story.23`)

## Triggered By (1)

Events that fire this event:

- [It doesn't have to take centuries to learn](https://www.stnewhorizons.org/ai/events/STH_sona_story.20.md) (`STH_sona_story.20`) - via option 1 "The Ba'ku must be protected."

## Triggers (2)

Events this event fires:

- [Escape to the mountains](https://www.stnewhorizons.org/ai/events/STH_sona_story.22.md) (`STH_sona_story.22`) - from option 1
- [Definitely feeling aggressive tendencies, sir!](https://www.stnewhorizons.org/ai/events/STH_sona_story.23.md) (`STH_sona_story.23`) - from option 2

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)
- depth 6: [It doesn't have to take centuries to learn](https://www.stnewhorizons.org/ai/events/STH_sona_story.20.md) (`STH_sona_story.20`)
- depth 7: [To satisfy the demands of a large one...](https://www.stnewhorizons.org/ai/events/STH_sona_story.21.md) (`STH_sona_story.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
