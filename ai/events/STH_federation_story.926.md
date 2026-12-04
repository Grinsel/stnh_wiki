# The Genesis Planet

- **Type:** Event
- **ID:** `STH_federation_story.926`
- **Listed in:** [Events > STH_federation_story](https://www.stnewhorizons.org/ai/events/groups/sth-federation-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.926](https://www.stnewhorizons.org/events.html?namespace=STH_federation_story&selectedEvent=STH_federation_story.926)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_story` (faction: federation, category: story, 217 events)
- **Title:** The Genesis Planet (text key `STH_federation_story.926.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_genesis_planet` ([image](https://www.stnewhorizons.org/pictures/genesis_planet.webp))
- **Source file:** `STH_federation_story_events.txt`

## Description

As the Reliant was destroyed its debris rained down on the lifeless planet below, causing the remains of Genesis to detonate in the planets upper atmosphere. The results are spectacular and as the explosions die down... where there was only lifelessness, the shoots of green growth could be seen all across the planet.

The planet is rapidly transformed from a lifeless rock to a vibrant world full of life.

Genesis works.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Wok Planet
  - Change Pc: Class M (Gaia)
  - Rename to **"Genesis Planet"**

## Options (1)

1. This is a miracle.

## Option 1 of 1: This is a miracle.

Button text key: `STH_federation_story.926.a`

### Effects

- **Randomly choose one of:**
  - **70:**
    - **Modifier:**
      - `factor = 10000`
      - Global flag *"STH_canon_mode_on"* is set
    - Trigger event [STH_federation_story.929](https://www.stnewhorizons.org/ai/events/STH_federation_story.929.md) after 7 days
  - **30:**
- ***Behind the scenes:***
  - **For every country:**
    - **Where:**
      - Has communications with The root scope
      - **Not:** Is the same as The root scope
    - Trigger event [STH_federation_story.927](https://www.stnewhorizons.org/ai/events/STH_federation_story.927.md)

### Triggers events

- [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.927.md) (`STH_federation_story.927`)
- [Reliant Salvageable](https://www.stnewhorizons.org/ai/events/STH_federation_story.929.md) (`STH_federation_story.929`)

## Triggered By (3)

Events that fire this event:

- [Abandon Ship](https://www.stnewhorizons.org/ai/events/STH_federation_story.924.md) (`STH_federation_story.924`) - via option 1 "The threat is over."
- [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`) - via option 1 "Their sacrifice is not in vain."
- [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`) - via option 1 "Well done."

## Triggers (2)

Events this event fires:

- [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.927.md) (`STH_federation_story.927`) - from option 1
- [Reliant Salvageable](https://www.stnewhorizons.org/ai/events/STH_federation_story.929.md) (`STH_federation_story.929`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [I Have Been...And Always Shall Be... Your Friend.](https://www.stnewhorizons.org/ai/events/STH_federation_story.923.md) (`STH_federation_story.923`)
- depth 1: [Abandon Ship](https://www.stnewhorizons.org/ai/events/STH_federation_story.924.md) (`STH_federation_story.924`)
- depth 1: [Of all the souls \[wrath_of_khan_2.GetName\] was the most human](https://www.stnewhorizons.org/ai/events/STH_federation_story.925.md) (`STH_federation_story.925`)
- depth 1: [Or the one](https://www.stnewhorizons.org/ai/events/STH_federation_story.928.md) (`STH_federation_story.928`)
- depth 2: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.926.md) (`STH_federation_story.926`) <- **this event**
- depth 3: [The Genesis Planet](https://www.stnewhorizons.org/ai/events/STH_federation_story.927.md) (`STH_federation_story.927`)
- depth 3: [Reliant Salvageable](https://www.stnewhorizons.org/ai/events/STH_federation_story.929.md) (`STH_federation_story.929`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
