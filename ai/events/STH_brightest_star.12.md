# The Brightest Star

- **Type:** Event
- **ID:** `STH_brightest_star.12`
- **Listed in:** [Events > STH_brightest_star](https://www.stnewhorizons.org/ai/events/groups/sth-brightest-star.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.12](https://www.stnewhorizons.org/events.html?namespace=STH_brightest_star&selectedEvent=STH_brightest_star.12)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_brightest_star` (faction: generic, category: anomaly, 14 events)
- **Title:** The Brightest Star (text key `STH_brightest_star.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_anomaly_brightestStar.txt`

## Description

This is a disaster! The Ba'ul must have detected our shuttle as it was leaving orbit of the planet. Our sensors on the \[Root.GetName\] have picked up the remains of the shuttle along with the biological remnants of the crew and the rescued Kelpien. It is clear from the debris that they were shot down by the Ba'ul defences.

Shortly after we picked up a message from the surface, our translators managed to decipher the message which very clearly states that any further tresspasses against Ba'ul High Council space will be met with further force. How should we respond?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "STH brightest star leader":**
  - **Kill leader:**
    - Show Notification: **yes**

## Options (2)

1. Reduce their towers to rubble.
2. Take the remains of the research and leave.

## Option 1 of 2: Reduce their towers to rubble.

Button text key: `STH_brightest_star.12.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **Any one of:**
    - Has **Xenophobe** ethic
    - Has **Fanatic Militarist** ethic
    - Has **Fanatic Xenophobe** ethic
    - Has **Genocidal** ethic
    - Has **Fanatic Genocidal** ethic
    - Has **Fanatic Xenophobe** ethic

### Effects

- Trigger event [STH_brightest_star.13](https://www.stnewhorizons.org/ai/events/STH_brightest_star.13.md) after 2 days

### Triggers events

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.13.md) (`STH_brightest_star.13`)

## Option 2 of 2: Take the remains of the research and leave.

Button text key: `STH_brightest_star.12.b`

### Effects

- **The owner:**
  - Huge Fixed Society Reward: **yes**

## Triggered By (2)

Events that fire this event:

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.3.md) (`STH_brightest_star.3`) - via option 1 "Start the rescue mission."
- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.10.md) (`STH_brightest_star.10`) - via option 1 "Get us back to the ship."

## Triggers (1)

Events this event fires:

- [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.13.md) (`STH_brightest_star.13`) - from option 1

## Event Chain

Part of a chain of 12 events linked by triggering. Chain start: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.1.md) (`STH_brightest_star.1`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.2.md) (`STH_brightest_star.2`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.201.md) (`STH_brightest_star.201`)
- depth 1: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.3.md) (`STH_brightest_star.3`)
- depth 2: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.12.md) (`STH_brightest_star.12`) <- **this event**
- depth 2: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.4.md) (`STH_brightest_star.4`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.13.md) (`STH_brightest_star.13`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.10.md) (`STH_brightest_star.10`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.5.md) (`STH_brightest_star.5`)
- depth 3: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.6.md) (`STH_brightest_star.6`)
- depth 4: [The First Kelpien to enter service](https://www.stnewhorizons.org/ai/events/STH_brightest_star.20.md) (`STH_brightest_star.20`)
- depth 4: [The Brightest Star](https://www.stnewhorizons.org/ai/events/STH_brightest_star.11.md) (`STH_brightest_star.11`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
