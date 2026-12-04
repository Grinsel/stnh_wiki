# Cardassia Rebels against the Dominion

- **Type:** Event
- **ID:** `STH_dominion_story.392`
- **Listed in:** [Events > STH_dominion_story](https://www.stnewhorizons.org/ai/events/groups/sth-dominion-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.392](https://www.stnewhorizons.org/events.html?namespace=STH_dominion_story&selectedEvent=STH_dominion_story.392)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dominion_story` (faction: dominion, category: story, 153 events)
- **Title:** Cardassia Rebels against the Dominion (text key `STH_dominion_story.392.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_bajoranWormhole_2` ([image](https://www.stnewhorizons.org/pictures/bajoranWormhole2.webp))
- **Source file:** `STH_dominion_story_events.txt`

## Description

Those fools on Cardassia have seen fit to united with the rebellion and join them in all our war against our forces!

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- Apply opinion modifier *"opinion_large_boost"* towards Target "cardassian union"
- **Target "cardassian union":**
  - **Pick a random owned planet:**
    - **Where:**
      - Is the capital world
    - +30 Add Planet Devastation
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
  - **Pick a random owned planet:**
    - **Where:**
      - Is not the capital
    - +30 Add Planet Devastation
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**
    - **Random Owned Pop Group:**
      - Kill Single Pop: **yes**

## Triggered By (1)

Events that fire this event:

- [A second class Cardassia?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.390.md) (`STH_dominion_story.390`) - via option 1 "Cardassia will Fight."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A second class Cardassia?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.390.md) (`STH_dominion_story.390`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A second class Cardassia?](https://www.stnewhorizons.org/ai/events/STH_dominion_story.390.md) (`STH_dominion_story.390`)
- depth 1: [Cardassia United against the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.391.md) (`STH_dominion_story.391`)
- depth 1: [Cardassia Rebels against the Dominion](https://www.stnewhorizons.org/ai/events/STH_dominion_story.392.md) (`STH_dominion_story.392`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
