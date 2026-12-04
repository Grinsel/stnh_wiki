# Greetings from Bajor

- **Type:** Event
- **ID:** `STH_occupation_situation.26`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.26](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.26)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Greetings from Bajor (text key `STH_occupation_situation.26.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

Greetings \[Root.GetRulerTitle\] I bring you greetings and blessings from your loyal subjects on Bajor, the new governing body is now in place and ready to serve you in all things, just as the Prophets would desire.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"bajoran_occupation_puppet"*
    - +150 Add Experience

## Options (1)

1. For the good of both worlds.

## Option 1 of 1: For the good of both worlds.

Button text key: `STH_occupation_situation.26.a`

## Triggered By (1)

Events that fire this event:

- [A new Regime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.25.md) (`STH_occupation_situation.25`) - via option 1 "The Occupation Continues."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A puppet state](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.24.md) (`STH_occupation_situation.24`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A puppet state](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.24.md) (`STH_occupation_situation.24`)
- depth 1: [A new Regime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.25.md) (`STH_occupation_situation.25`)
- depth 2: [Greetings from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.26.md) (`STH_occupation_situation.26`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
