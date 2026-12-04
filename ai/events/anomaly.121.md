# Eddic, Monolithic

- **Type:** Event
- **ID:** `anomaly.121`
- **Listed in:** [Events > anomaly](https://www.stnewhorizons.org/ai/events/groups/anomaly.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.121](https://www.stnewhorizons.org/events.html?namespace=anomaly&selectedEvent=anomaly.121)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `anomaly` (faction: generic, category: anomaly, 273 events)
- **Title:** Eddic, Monolithic (text key `anomaly.120.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROMFROM`
- **Picture:** `GFX_evt_alien_city` ([image](https://www.stnewhorizons.org/pictures/alien_city.webp))
- **Source file:** `anomaly_events_3.txt`

## Description

The annotated reproductions of the monolithic imagery found on \[From.From.GetName\] prove immensely popular in the \[Root.GetName\].

Many citizens state that the fantastical annals have completely changed how they feel about aliens.

## Options (2)

1. Intriguing.
2. Interesting.

## Option 1 of 2: Intriguing.

Button text key: `INTRIGUING`

**Tooltip:** *Approximately 600 Pops gain the Xenophile Ethic.* (key `anomaly.121.a.tooltip`)

### Shows if

The option is only shown if:

- Country flag *"eddic_1"* is set

### Effects

- ***Behind the scenes:***
  - Remove country flag *"eddic_1"*

## Option 2 of 2: Interesting.

Button text key: `INTERESTING`

**Tooltip:** *Approximately 300 Pops gain the Xenophile Ethic.* (key `anomaly.121.b.tooltip`)

### Shows if

The option is only shown if:

- Country flag *"eddic_2"* is set

### Effects

- ***Behind the scenes:***
  - Remove country flag *"eddic_2"*

## Triggered By (1)

Events that fire this event:

- [Eddic, Monolithic](https://www.stnewhorizons.org/ai/events/anomaly.120.md) (`anomaly.120`) - via option 2 "They are... beautiful."

## Event Chain

Part of a chain of 79 events linked by triggering. Chain start: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Lost in Space](https://www.stnewhorizons.org/ai/events/STH_minor_anomaly.500.md) (`STH_minor_anomaly.500`)
- depth 1: [Contact Report: Remnants](https://www.stnewhorizons.org/ai/events/story.5.md) (`story.5`)
- depth 2: [Eddic, Monolithic](https://www.stnewhorizons.org/ai/events/anomaly.120.md) (`anomaly.120`)
- depth 3: [Eddic, Monolithic](https://www.stnewhorizons.org/ai/events/anomaly.121.md) (`anomaly.121`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
