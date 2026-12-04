# Resource Collection

- **Type:** Event
- **ID:** `STH_occupation_situation.19`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.19](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.19)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** Resource Collection (text key `STH_occupation_situation.19.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `dominion_room` ([image](https://www.stnewhorizons.org/pictures/dominion_room.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

As promised we provide you with all that Bajor has to offer as we continue to look to work with our Cardassian friends.

## Description variant 2 of 4

Your payment will be made ready for you to collect Cardassian, I believe there is nothing more for us to speak on today.

## Description variant 3 of 4

Take what you must and let us be done with this conversation.

## Description variant 4 of 4

You Cardassians take and take with no regard for the consequences, mark our words the Prophets will see better times for the Bajoran people.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"bajoran_republic"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"bajoran_ruler"*

## Options (1)

1. Resources Received Bajoran.

## Option 1 of 1: Resources Received Bajoran.

Button text key: `STH_occupation_situation.19.a`

### Effects

- Gain Minerals +7500, Alloys +5000, Food +5000
- Sth Bajoran Occupation Add Progress 3: **yes**
- ***Behind the scenes:***
  - **If the following is true:**
    - Global flag *"bajoran_event_rebellion_starts"* is set
  - **Then do:**
    - Sth Bajoran Occupation Add Progress 3: **yes**

## Triggered By (1)

Events that fire this event:

- [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.18.md) (`STH_occupation_situation.18`) - via option 1 "Release all materials."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Report from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.15.md) (`STH_occupation_situation.15`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Report from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.15.md) (`STH_occupation_situation.15`)
- depth 1: [A New Bajoran Prefect](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.16.md) (`STH_occupation_situation.16`)
- depth 1: [Harvest Resources](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.17.md) (`STH_occupation_situation.17`)
- depth 2: [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.18.md) (`STH_occupation_situation.18`)
- depth 3: [Resource Collection](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.19.md) (`STH_occupation_situation.19`) <- **this event**
- depth 3: [STH_occupation_situation.20.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.20.md) (`STH_occupation_situation.20`)
- depth 3: [STH_occupation_situation.21.name](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.21.md) (`STH_occupation_situation.21`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
