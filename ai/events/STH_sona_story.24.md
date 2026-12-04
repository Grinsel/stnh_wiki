# Baku Village secured

- **Type:** Event
- **ID:** `STH_sona_story.24`
- **Listed in:** [Events > STH_sona_story](https://www.stnewhorizons.org/ai/events/groups/sth-sona-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.24](https://www.stnewhorizons.org/events.html?namespace=STH_sona_story&selectedEvent=STH_sona_story.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_sona_story` (faction: generic, category: story, 26 events)
- **Title:** Baku Village secured (text key `STH_sona_story.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_baku_planet` ([image](https://www.stnewhorizons.org/pictures/baku_planet.webp))
- **Source file:** `STH_sona_story_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Following a chase across the mountains, our forces have managed to capture most of the villagers and a number of rogue forces from the planet's surface.

It is time we put this costly alliance to one side and remove our allies from the equation as they have caused us nothing but trouble since we first approached them. Adhar Ru'afo and his forces must now destroy their ships.

## Description variant 2 of 2

Following a fierce battle within the Ba'ku village, our forces have managed to capture or kill most of the villagers and a number of rogue forces from the planet's surface.

It is time we put this costly alliance to one side and remove our allies from the equation as they have caused us nothing but trouble since we first approached them. Adhar Ru'afo and his forces must now destroy their ships.

## Options (1)

1. Destroy them!

## Option 1 of 1: Destroy them!

Button text key: `STH_sona_story.24.a`

### Effects

- ***Behind the scenes:***
  - Set country flag *"sona_unlocked"*
  - **Give Technology:**
    - Tech: Supercarrier Blueprints
    - Message: **yes**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"sona_command"* is set
    - Trigger event [STH_sona_story.25](https://www.stnewhorizons.org/ai/events/STH_sona_story.25.md) after 1 days

### Triggers events

- [End the Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.25.md) (`STH_sona_story.25`)

### Flags set

`sona_unlocked`

## Triggered By (2)

Events that fire this event:

- [Escape to the mountains](https://www.stnewhorizons.org/ai/events/STH_sona_story.22.md) (`STH_sona_story.22`) - via option 1 "We have done all we can here."
- [Definitely feeling aggressive tendencies, sir!](https://www.stnewhorizons.org/ai/events/STH_sona_story.23.md) (`STH_sona_story.23`) - via option 1 "We have done all we can here."

## Triggers (1)

Events this event fires:

- [End the Insurrection](https://www.stnewhorizons.org/ai/events/STH_sona_story.25.md) (`STH_sona_story.25`) - from option 1

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_sona_story.1`](https://www.stnewhorizons.org/ai/events/STH_sona_story.1.md)
- depth 1: [Fountain of Youth](https://www.stnewhorizons.org/ai/events/STH_sona_story.2.md) (`STH_sona_story.2`)
- depth 2: [Joint Venture within the Briar Patch](https://www.stnewhorizons.org/ai/events/STH_sona_story.3.md) (`STH_sona_story.3`)
- depth 3: [The Ba'ku mission has been approved](https://www.stnewhorizons.org/ai/events/STH_sona_story.4.md) (`STH_sona_story.4`)
- depth 4: [`STH_sona_story.19`](https://www.stnewhorizons.org/ai/events/STH_sona_story.19.md)
- depth 5: [TIme to get rid of the Baku](https://www.stnewhorizons.org/ai/events/STH_sona_story.16.md) (`STH_sona_story.16`)
- depth 6: [It doesn't have to take centuries to learn](https://www.stnewhorizons.org/ai/events/STH_sona_story.20.md) (`STH_sona_story.20`)
- depth 7: [To satisfy the demands of a large one...](https://www.stnewhorizons.org/ai/events/STH_sona_story.21.md) (`STH_sona_story.21`)
- depth 8: [Escape to the mountains](https://www.stnewhorizons.org/ai/events/STH_sona_story.22.md) (`STH_sona_story.22`)
- depth 9: [Baku Village secured](https://www.stnewhorizons.org/ai/events/STH_sona_story.24.md) (`STH_sona_story.24`) <- **this event**

## Flags set by this event

`sona_unlocked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
