# \[From.GetName\] Joins the \[Root.GetName\]

- **Type:** Event
- **ID:** `theFederation.118`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.118](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.118)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** \[From.GetName\] Joins the \[Root.GetName\] (text key `theFederation.118.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Amongst crowds of diplomats, representatives, media and gathered onlookers, the leadership of \[From.GetName\] signs their name against the Federation Charter to become the newest member of the growing \[Root.GetName\]

## Description variant 2 of 2

The Federation Council will not ask \[From.GetName\] to enter an active war as the price of membership. The signing ceremony is postponed until both governments are at peace.

## Options (3)

1. The Federations Grows.
2. Postpone accession until hostilities have ceased.
3. The accession can no longer proceed.

## Option 1 of 3: The Federations Grows.

Button text key: `theFederation.118.a`

### Shows if

The option is only shown if:

- The source exists
- The source's source exists
- Is at peace
- **The source:**
  - Is at peace

### Effects

- ***Behind the scenes:***
  - **The source:**
    - Federation Accession: **yes**
- **The source's source:**
  - Destroy Situation: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Option 2 of 3: Postpone accession until hostilities have ceased.

Button text key: `theFederation.118.b`

### Shows if

The option is only shown if:

- The source exists
- The source's source exists
- **Any one of:**
  - Is at war
  - **The source:**
    - Is at war

### Effects

- ***Behind the scenes:***
  - Trigger event [theFederation.1219](https://www.stnewhorizons.org/ai/events/theFederation.1219.md) after 180 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

### Triggers events

- [`theFederation.1219`](https://www.stnewhorizons.org/ai/events/theFederation.1219.md)

## Option 3 of 3: The accession can no longer proceed.

Button text key: `theFederation.118.c`

### Shows if

The option is only shown if:

- **Any one of:**
  - **Not:** The source exists
  - **Not:** The source's source exists

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - The source's source exists
  - **Then do:**
    - **The source's source:**
      - Destroy Situation: This

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 100`

## Triggered By (2)

Events that fire this event:

- [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`) - via option 1 "Become a Member World."
- [`theFederation.1219`](https://www.stnewhorizons.org/ai/events/theFederation.1219.md) - via its own effects (not a specific option)

## Triggers (1)

Events this event fires:

- [`theFederation.1219`](https://www.stnewhorizons.org/ai/events/theFederation.1219.md) - from option 2

## Event Chain

Part of a chain of 41 events linked by triggering. Chain start: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Time to join the Federation](https://www.stnewhorizons.org/ai/events/theFederation.117.md) (`theFederation.117`)
- depth 1: [\[From.GetName\] Joins the \[Root.GetName\]](https://www.stnewhorizons.org/ai/events/theFederation.118.md) (`theFederation.118`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
