# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.75`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.75](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.75)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.75.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_expanseHatchery2` ([image](https://www.stnewhorizons.org/pictures/expanseHatchery2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

After several days the medical team is able to create a synthetic compound which neutralises the effects of the Insectoid pheromones, and restores the Captain to \[xindi_probe_leader.GetHerHis\] normal self.

The Insectoid eggs begin to hatch, and Captain \[xindi_probe_leader.GetName\] is forced to decide how to proceed - leaving the infants on the surface or 'adopting' them aboard the ship.

## Options (3)

1. Leave the infants alone.
2. Adopt the infants.
3. Leave a buoy to signal the Insectoids.

## Option 1 of 3: Leave the infants alone.

Button text key: `STH_united_earth_story.75.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Country flag *"expanseDegraPersuaded"* is set
  - **Then do:**
    - Trigger event [STH_united_earth_story.49](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) after 30 days (random delay up to 5 days)
  - **Otherwise:**
    - Trigger event [STH_united_earth_story.50](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) after 90 days (random delay up to 15 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`)

## Option 2 of 3: Adopt the infants.

Button text key: `STH_united_earth_story.75.b`

### Effects

- ***Behind the scenes:***
  - Set country flag *"expanseHatcheryAdopted"*
  - **If the following is true:**
    - Country flag *"expanseDegraPersuaded"* is set
  - **Then do:**
    - Trigger event [STH_united_earth_story.49](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) after 30 days (random delay up to 5 days)
  - **Otherwise:**
    - Trigger event [STH_united_earth_story.50](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) after 90 days (random delay up to 15 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`)

### Flags set

`expanseHatcheryAdopted`

## Option 3 of 3: Leave a buoy to signal the Insectoids.

Button text key: `STH_united_earth_story.75.c`

### Effects

- ***Behind the scenes:***
  - Set country flag *"expanseHatcheryNotified"*
  - **If the following is true:**
    - Country flag *"expanseDegraPersuaded"* is set
  - **Then do:**
    - Trigger event [STH_united_earth_story.49](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) after 30 days (random delay up to 5 days)
  - **Otherwise:**
    - Trigger event [STH_united_earth_story.50](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) after 90 days (random delay up to 15 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`)

### Flags set

`expanseHatcheryNotified`

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.73.md) (`STH_united_earth_story.73`) - via option 2 "Research a cure."

## Triggers (2)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.49.md) (`STH_united_earth_story.49`) - from option 1, option 2, option 3
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 15.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`)
- depth 8: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`)
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`)
- depth 10: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)
- depth 11: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.40.md) (`STH_united_earth_story.40`)
- depth 12: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) (`STH_united_earth_story.43`)
- depth 13: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.44.md) (`STH_united_earth_story.44`)
- depth 14: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.50.md) (`STH_united_earth_story.50`)
- depth 15: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.75.md) (`STH_united_earth_story.75`) <- **this event**

## Flags set by this event

`expanseHatcheryAdopted`, `expanseHatcheryNotified`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
