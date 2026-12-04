# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.35`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.35](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.35)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.35.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseArboreal1` ([image](https://www.stnewhorizons.org/pictures/expanseArboreal1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Months of investigation have led Captain \[xindi_probe_leader.GetName\] to a Xindi mining colony where Kemocite, a key element used in the Xindi probe attack on Earth, is being produced in huge quantities. The mines appear to be surrounded by a number of small settlements with layouts suggesting civilian use.

With enough time and materials we could fashion a series of explosive charges that would destroy the Kemocite mines while avoiding damaging the civilian structures, but any delay could allow the Xindi to collect more Kemocite for their next weapon.

## Options (3)

1. Have \[xindi_probe_leader.GetName\] lead an away team to the colony.
2. Sabotage the kemocite storage only.
3. Destroy the entire facility.

## Option 1 of 3: Have \[xindi_probe_leader.GetName\] lead an away team to the colony.

Button text key: `STH_united_earth_story.35.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.36](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`)

## Option 2 of 3: Sabotage the kemocite storage only.

Button text key: `STH_united_earth_story.35.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Minerals
  - Value: more than 249

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_united_earth_story.37](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.37.md)
    - **25:**
      - Trigger event [STH_united_earth_story.38](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.38.md)
- Gain Minerals -250

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.37.md) (`STH_united_earth_story.37`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.38.md) (`STH_united_earth_story.38`)

## Option 3 of 3: Destroy the entire facility.

Button text key: `STH_united_earth_story.35.c`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.38](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.38.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.38.md) (`STH_united_earth_story.38`)

## Triggered By (3)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.33.md) (`STH_united_earth_story.33`) - via option 1 "Excellent."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.34.md) (`STH_united_earth_story.34`) - via option 1 "Unfortunately."

## Triggers (3)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.37.md) (`STH_united_earth_story.37`) - from option 2
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.38.md) (`STH_united_earth_story.38`) - from option 2, option 3

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 8.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md)
- depth 1: [Alien Probe](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.14.md) (`STH_united_earth_story.14`)
- depth 2: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.15.md) (`STH_united_earth_story.15`)
- depth 3: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.16.md) (`STH_united_earth_story.16`)
- depth 4: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.17.md) (`STH_united_earth_story.17`)
- depth 5: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.30.md) (`STH_united_earth_story.30`)
- depth 6: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.31.md) (`STH_united_earth_story.31`)
- depth 7: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.32.md) (`STH_united_earth_story.32`)
- depth 8: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
