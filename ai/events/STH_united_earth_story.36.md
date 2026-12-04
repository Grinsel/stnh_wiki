# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.36`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.36](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.36)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.36.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseArboreal2` ([image](https://www.stnewhorizons.org/pictures/expanseArboreal2.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Infiltrating the mining colony, Captain \[xindi_probe_leader.GetName\]'s team have identified the head of operations and have captured him in his home.

Questioning the Xindi-Arboreal, a male named Gralik, reveals how he had been assured the Kemocite produced at the colony was for research purposes only. Horrified at the prospect of his work killing millions Gralik agrees to help sabotage the next shipment of Kemocite and provide a tracking device to enable the Enterprise to follow the shipment to wherever these weapons are being produced.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"expanseGralikTalked"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_united_earth_story.36.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_united_earth_story.39](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) after 90 days (random delay up to 20 days)
    - **10:**
      - **Modifier:**
        - `factor = 100`
        - Canon Mode Activated: **yes**
      - Trigger event [STH_united_earth_story.80](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.80.md) after 45 days (random delay up to 10 days)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.80.md) (`STH_united_earth_story.80`)

## Triggered By (1)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.35.md) (`STH_united_earth_story.35`) - via option 1 "Have \[xindi_probe_leader.GetName\] lead an away team to the colony."

## Triggers (2)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.39.md) (`STH_united_earth_story.39`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.80.md) (`STH_united_earth_story.80`) - from option 1

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 9.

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
- depth 9: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.36.md) (`STH_united_earth_story.36`) <- **this event**

## Flags set by this event

`expanseGralikTalked`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
