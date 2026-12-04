# Spin The Wheel!

- **Type:** Event
- **ID:** `STH_ferengi_flavour.11`
- **Listed in:** [Events > STH_ferengi_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-ferengi-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_flavour&selectedEvent=STH_ferengi_flavour.11](https://www.stnewhorizons.org/events.html?namespace=STH_ferengi_flavour&selectedEvent=STH_ferengi_flavour.11)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_ferengi_flavour` (faction: ferengi, category: misc, 13 events)
- **Title:** Spin The Wheel! (text key `STH_ferengi_flavour.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_ferengiDaboWheel` ([image](https://www.stnewhorizons.org/pictures/ferengiDaboWheel.webp))
- **Source file:** `STH_ferengi_flavour_events.txt`

## Description

The dealer smiles and says:

'Place your bets.'

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"ruler"*

## Options (6)

1. Neon Nebula!
2. Quartz Quasar!
3. Veridian Vortex!
4. Black Hole!
5. Blue Wormhole!
6. On second thoughts...

## Option 1 of 6: Neon Nebula!

Button text key: `STH_ferengi_flavour.11.a`

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Energy Credits
  - Amount: more than 99

### Effects

- Small Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **0:**
      - Trigger event [STH_ferengi_flavour.2](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.2.md)
    - **45:**
      - Trigger event [STH_ferengi_flavour.3](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.3.md)
    - **55:**
      - Trigger event [STH_ferengi_flavour.4](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.4.md)

### Triggers events

- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.2.md) (`STH_ferengi_flavour.2`)
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.3.md) (`STH_ferengi_flavour.3`)
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.4.md) (`STH_ferengi_flavour.4`)

## Option 2 of 6: Quartz Quasar!

Button text key: `STH_ferengi_flavour.11.b`

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Energy Credits
  - Amount: more than 99

### Effects

- Small Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_ferengi_flavour.2](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.2.md)
    - **30:**
      - Trigger event [STH_ferengi_flavour.3](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.3.md)
    - **60:**
      - Trigger event [STH_ferengi_flavour.4](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.4.md)

### Triggers events

- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.2.md) (`STH_ferengi_flavour.2`)
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.3.md) (`STH_ferengi_flavour.3`)
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.4.md) (`STH_ferengi_flavour.4`)

## Option 3 of 6: Veridian Vortex!

Button text key: `STH_ferengi_flavour.11.c`

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Energy Credits
  - Amount: more than 149

### Effects

- Gain Energy Credits -150
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **0:**
      - Trigger event [STH_ferengi_flavour.5](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.5.md)
    - **45:**
      - Trigger event [STH_ferengi_flavour.6](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.6.md)
    - **55:**
      - Trigger event [STH_ferengi_flavour.7](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.7.md)

### Triggers events

- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.5.md) (`STH_ferengi_flavour.5`)
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.6.md) (`STH_ferengi_flavour.6`)
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.7.md) (`STH_ferengi_flavour.7`)

## Option 4 of 6: Black Hole!

Button text key: `STH_ferengi_flavour.11.d`

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Energy Credits
  - Amount: more than 149

### Effects

- Gain Energy Credits -150
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **10:**
      - Trigger event [STH_ferengi_flavour.5](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.5.md)
    - **30:**
      - Trigger event [STH_ferengi_flavour.6](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.6.md)
    - **60:**
      - Trigger event [STH_ferengi_flavour.7](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.7.md)

### Triggers events

- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.5.md) (`STH_ferengi_flavour.5`)
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.6.md) (`STH_ferengi_flavour.6`)
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.7.md) (`STH_ferengi_flavour.7`)

## Option 5 of 6: Blue Wormhole!

Button text key: `STH_ferengi_flavour.11.e`

### Shows if

The option is only shown if:

- **Has Country Resource:**
  - Type: Energy Credits
  - Amount: more than 199

### Effects

- Medium Fixed Energy Cost: **yes**
- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **15:**
      - Trigger event [STH_ferengi_flavour.8](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.8.md)
    - **10:**
      - Trigger event [STH_ferengi_flavour.9](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.9.md)
    - **75:**
      - Trigger event [STH_ferengi_flavour.10](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.10.md)

### Triggers events

- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.8.md) (`STH_ferengi_flavour.8`)
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.9.md) (`STH_ferengi_flavour.9`)
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.10.md) (`STH_ferengi_flavour.10`)

## Option 6 of 6: On second thoughts...

Button text key: `STH_ferengi_flavour.11.f`

## Triggered By (9)

Events that fire this event:

- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.2.md) (`STH_ferengi_flavour.2`) - via option 2 "Dabo! Another spin?"
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.3.md) (`STH_ferengi_flavour.3`) - via option 2 "Dabo. Another spin?"
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.4.md) (`STH_ferengi_flavour.4`) - via option 2 "Oh well, another spin?"
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.5.md) (`STH_ferengi_flavour.5`) - via option 2 "Dabo! Another spin?"
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.6.md) (`STH_ferengi_flavour.6`) - via option 2 "Dabo. Another spin?"
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.7.md) (`STH_ferengi_flavour.7`) - via option 2 "Oh well, another spin?"
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.8.md) (`STH_ferengi_flavour.8`) - via option 2 "Dabo! Another spin?"
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.9.md) (`STH_ferengi_flavour.9`) - via option 2 "Dabo. Another spin?"
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.10.md) (`STH_ferengi_flavour.10`) - via option 2 "Oh well, another spin?"

## Triggers (9)

Events this event fires:

- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.2.md) (`STH_ferengi_flavour.2`) - from option 1, option 2
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.3.md) (`STH_ferengi_flavour.3`) - from option 1, option 2
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.4.md) (`STH_ferengi_flavour.4`) - from option 1, option 2
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.5.md) (`STH_ferengi_flavour.5`) - from option 3, option 4
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.6.md) (`STH_ferengi_flavour.6`) - from option 3, option 4
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.7.md) (`STH_ferengi_flavour.7`) - from option 3, option 4
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.8.md) (`STH_ferengi_flavour.8`) - from option 5
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.9.md) (`STH_ferengi_flavour.9`) - from option 5
- [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.10.md) (`STH_ferengi_flavour.10`) - from option 5

## Event Chain

Part of a chain of 11 events linked by triggering. Chain start: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.1.md) (`STH_ferengi_flavour.1`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.1.md) (`STH_ferengi_flavour.1`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.10.md) (`STH_ferengi_flavour.10`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.2.md) (`STH_ferengi_flavour.2`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.3.md) (`STH_ferengi_flavour.3`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.4.md) (`STH_ferengi_flavour.4`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.5.md) (`STH_ferengi_flavour.5`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.6.md) (`STH_ferengi_flavour.6`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.7.md) (`STH_ferengi_flavour.7`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.8.md) (`STH_ferengi_flavour.8`)
- depth 1: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.9.md) (`STH_ferengi_flavour.9`)
- depth 2: [Spin The Wheel!](https://www.stnewhorizons.org/ai/events/STH_ferengi_flavour.11.md) (`STH_ferengi_flavour.11`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
