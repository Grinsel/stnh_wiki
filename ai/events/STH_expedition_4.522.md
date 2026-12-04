# Diplomatic Conference.

- **Type:** Event
- **ID:** `STH_expedition_4.522`
- **Listed in:** [Events > STH_expedition_4](https://www.stnewhorizons.org/ai/events/groups/sth-expedition-4.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.522](https://www.stnewhorizons.org/events.html?namespace=STH_expedition_4&selectedEvent=STH_expedition_4.522)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_expedition_4` (faction: generic, category: misc, 96 events)
- **Title:** Diplomatic Conference. (text key `STH_expedition_4.522.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_diplomacy_good` ([image](https://www.stnewhorizons.org/pictures/diplomacy_good.webp))
- **Source file:** `STH_expedition_events_4.txt`

## Description

We have been approached by \[sth_expedition_hero_Leader_1.GetName\] of the \[From.GetName\] offering to host a conference between us and our rivals \[STH_expedition_4_rival_1.GetName\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"STH_expedition_4_rival_1"* is set
  - Remember this as target *"STH_expedition_4_rival_1"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"STH_expedition_4_rival_2"* is set
  - Remember this as target *"STH_expedition_4_rival_2"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"sth_expedition_hero_Leader_1"* is set
  - Remember this as target *"sth_expedition_hero_Leader_1"*
  - +25 Add Experience

## Options (2)

1. Accept.
2. Refuse.

## Option 1 of 2: Accept.

Button text key: `STH_expedition_4.522.a`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_expedition_4.526](https://www.stnewhorizons.org/ai/events/STH_expedition_4.526.md) after 2 days
  - **The source's source:**
    - Trigger event [STH_expedition_4.527](https://www.stnewhorizons.org/ai/events/STH_expedition_4.527.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 7`

### Triggers events

- [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.526.md) (`STH_expedition_4.526`)
- [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.527.md) (`STH_expedition_4.527`)

## Option 2 of 2: Refuse.

Button text key: `STH_expedition_4.522.b`

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Trigger event [STH_expedition_4.524](https://www.stnewhorizons.org/ai/events/STH_expedition_4.524.md) after 2 days
  - **The source's source:**
    - Trigger event [STH_expedition_4.525](https://www.stnewhorizons.org/ai/events/STH_expedition_4.525.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [Diplomatic Conference Rejected](https://www.stnewhorizons.org/ai/events/STH_expedition_4.524.md) (`STH_expedition_4.524`)
- [Diplomatic Conference Rejected](https://www.stnewhorizons.org/ai/events/STH_expedition_4.525.md) (`STH_expedition_4.525`)

## Triggered By (1)

Events that fire this event:

- [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.521.md) (`STH_expedition_4.521`) - via option 1 "Accept mediation."

## Triggers (4)

Events this event fires:

- [Diplomatic Conference Rejected](https://www.stnewhorizons.org/ai/events/STH_expedition_4.524.md) (`STH_expedition_4.524`) - from option 2
- [Diplomatic Conference Rejected](https://www.stnewhorizons.org/ai/events/STH_expedition_4.525.md) (`STH_expedition_4.525`) - from option 2
- [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.526.md) (`STH_expedition_4.526`) - from option 1
- [Diplomatic Conference Accepted](https://www.stnewhorizons.org/ai/events/STH_expedition_4.527.md) (`STH_expedition_4.527`) - from option 1

## Event Chain

Part of a chain of 18 events linked by triggering. Chain start: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.426`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.426.md)
- depth 1: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.520.md) (`STH_expedition_4.520`)
- depth 2: [Diplomatic Conference](https://www.stnewhorizons.org/ai/events/STH_expedition_4.521.md) (`STH_expedition_4.521`)
- depth 3: [Diplomatic Conference.](https://www.stnewhorizons.org/ai/events/STH_expedition_4.522.md) (`STH_expedition_4.522`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
