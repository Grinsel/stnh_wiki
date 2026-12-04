# A puppet state

- **Type:** Event
- **ID:** `STH_occupation_situation.24`
- **Listed in:** [Events > STH_occupation_situation](https://www.stnewhorizons.org/ai/events/groups/sth-occupation-situation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.24](https://www.stnewhorizons.org/events.html?namespace=STH_occupation_situation&selectedEvent=STH_occupation_situation.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_occupation_situation` (faction: dominion, category: misc, 95 events)
- **Title:** A puppet state (text key `STH_occupation_situation.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_cardassianCommittee` ([image](https://www.stnewhorizons.org/pictures/cardassianCommittee.webp))
- **Source file:** `STH_bajoran_occupation_situation_events.txt`

## Description

As we continue to progress our plans for Bajor, our military and expansion advisors recommend installing a new more agreeable regime that is more supportive of our goals for the planet.

The 'Bajoran Occupational Government' will continue to serve the interests of all parties and legitimise our occupation of the planet in the eyes of our galactic neighbours.

## Trigger Conditions

The event can only fire if:

- Country flag *"cardassian_union"* is set

## Options (1)

1. Replace the leadership.

## Option 1 of 1: Replace the leadership.

Button text key: `STH_occupation_situation.24.a`

### Effects

- **Target "bajoran republic":**
  - Trigger event [STH_occupation_situation.25](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.25.md) after 10 days (random delay up to 5 days)
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - **Kill leader:**
      - Show Notification: **yes**

### Triggers events

- [A new Regime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.25.md) (`STH_occupation_situation.25`)

## Triggers (1)

Events this event fires:

- [A new Regime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.25.md) (`STH_occupation_situation.25`) - from option 1

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [A puppet state](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.24.md) (`STH_occupation_situation.24`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [A puppet state](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.24.md) (`STH_occupation_situation.24`) <- **this event**
- depth 1: [A new Regime](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.25.md) (`STH_occupation_situation.25`)
- depth 2: [Greetings from Bajor](https://www.stnewhorizons.org/ai/events/STH_occupation_situation.26.md) (`STH_occupation_situation.26`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
