# The Expanse

- **Type:** Event
- **ID:** `STH_united_earth_story.43`
- **Listed in:** [Events > STH_united_earth_story](https://www.stnewhorizons.org/ai/events/groups/sth-united-earth-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.43](https://www.stnewhorizons.org/events.html?namespace=STH_united_earth_story&selectedEvent=STH_united_earth_story.43)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_united_earth_story` (faction: federation, category: story, 97 events)
- **Title:** The Expanse (text key `STH_united_earth_story.43.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_expanseDegra1` ([image](https://www.stnewhorizons.org/pictures/expanseDegra1.webp))
- **Source file:** `STH_united_earth_story_events.txt`

## Description

Long weeks spent hunting the Expanse have paid off as the Enterprise has successfully captured a shuttle belonging to the Xindi Primate scientist leading their weapons project against \[Root.Capital.GetName\], a male named Degra.

Captain \[xindi_probe_leader.GetName\] must now decide how to take advantage of \[xindi_probe_leader.GetHerHis\] new captive. The Tactical Officer suggests an elaborate ruse using memory inhibiting drugs and a mock shuttlepod to extract the location of the final Xindi weapon from Degra, but the resources required are substantial.

An initial interrogation reveals little beyond the knowledge that the Xindi apparently believe that destroying Earth is their only hope of survival.

## Options (3)

1. Abandon Degra on an uninhabited world.
2. Prepare the deception.
3. Free Degra as a symbol of goodwill.

## Option 1 of 3: Abandon Degra on an uninhabited world.

Button text key: `STH_united_earth_story.43.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_united_earth_story.44](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.44.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.44.md) (`STH_united_earth_story.44`)

## Option 2 of 3: Prepare the deception.

Button text key: `STH_united_earth_story.43.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: more than 99

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **75:**
      - Trigger event [STH_united_earth_story.45](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.45.md)
    - **25:**
      - Trigger event [STH_united_earth_story.46](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.46.md)
- Small Fixed Energy Cost: **yes**

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.45.md) (`STH_united_earth_story.45`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.46.md) (`STH_united_earth_story.46`)

## Option 3 of 3: Free Degra as a symbol of goodwill.

Button text key: `STH_united_earth_story.43.c`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **50:**
      - Trigger event [STH_united_earth_story.47](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.47.md)
    - **50:**
      - Trigger event [STH_united_earth_story.48](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.48.md)

### Triggers events

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.47.md) (`STH_united_earth_story.47`)
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.48.md) (`STH_united_earth_story.48`)

## Triggered By (3)

Events that fire this event:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.40.md) (`STH_united_earth_story.40`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.41.md) (`STH_united_earth_story.41`) - via option 1 "Understood."
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.42.md) (`STH_united_earth_story.42`) - via option 1 "Understood."

## Triggers (5)

Events this event fires:

- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.44.md) (`STH_united_earth_story.44`) - from option 1
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.45.md) (`STH_united_earth_story.45`) - from option 2
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.46.md) (`STH_united_earth_story.46`) - from option 2
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.47.md) (`STH_united_earth_story.47`) - from option 3
- [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.48.md) (`STH_united_earth_story.48`) - from option 3

## Event Chain

Part of a chain of 43 events linked by triggering. Chain start: [`STH_united_earth_story.10`](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.10.md); this event is at depth 12.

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
- depth 12: [The Expanse](https://www.stnewhorizons.org/ai/events/STH_united_earth_story.43.md) (`STH_united_earth_story.43`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
