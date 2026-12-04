# Sects Apart

- **Type:** Event
- **ID:** `STH_kazon_story.3`
- **Listed in:** [Events > STH_kazon_story](https://www.stnewhorizons.org/ai/events/groups/sth-kazon-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kazon_story&selectedEvent=STH_kazon_story.3](https://www.stnewhorizons.org/events.html?namespace=STH_kazon_story&selectedEvent=STH_kazon_story.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kazon_story` (faction: kazon, category: story, 6 events)
- **Title:** Sects Apart (text key `STH_kazon_story.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kazonAttack` ([image](https://www.stnewhorizons.org/pictures/kazonAttack.webp))
- **Source file:** `STH_kazon_story_events.txt`

## Description

After months of debate in the Great Chambers, the \[rebelCountry1.GetName\] has declared open revolt against the government of \[Root.GetRulerTitle\] \[Root.GetRulerName\] from their stronghold on \[rebelCountry1.Capital.GetName\].

Barely had the news arrived on \[Root.Capital.GetName\] before another blow was dealt to the \[Root.GetRulerTitle\]'s leadership with a similar declaration from the \[rebelCountry2.GetName\] on \[rebelCountry2.Capital.GetName\].

While so far no other Sects have pledged themselves to the rebels, all Sects eagerly await at the opportunity to further their agendas in the coming conflict.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Create Kazon Rebel Country 1: **yes**
  - Transfer ownership to: last_created_country
- **The newly created country:**
  - Remember this as target *"rebelCountry1"*
- **The source's source:**
  - Create Kazon Rebel Country 2: **yes**
  - Transfer ownership to: last_created_country
- **The newly created country:**
  - Remember this as target *"rebelCountry2"*

## Options (1)

1. \[rebelCountry1.GetName\] scum! \[rebelCountry2.GetName\] traitors!

## Option 1 of 1: \[rebelCountry1.GetName\] scum! \[rebelCountry2.GetName\] traitors!

Button text key: `STH_kazon_story.3.a`

## Triggered By (1)

Events that fire this event:

- [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.1.md) (`STH_kazon_story.1`) - via option 1 "We must do all we can to preserve the integrity of Kazon space!", option 2 "Now is not the time for Kazon to fight Kazon.", option 3 "Let them try!"

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.1.md) (`STH_kazon_story.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.1.md) (`STH_kazon_story.1`)
- depth 1: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.2.md) (`STH_kazon_story.2`)
- depth 1: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.3.md) (`STH_kazon_story.3`) <- **this event**
- depth 1: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_story.4.md) (`STH_kazon_story.4`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
