# Tox Uthat

- **Type:** Event
- **ID:** `STH_relics_flavour.1603`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1603](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1603)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Tox Uthat (text key `STH_relics_flavour.1603.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tox_uthat` ([image](https://www.stnewhorizons.org/pictures/tox_uthat.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Two thieves have broken into one of our storage facilities where the Tox Uthat is being held during a state visit by \[Root.GetRulerTitle\] \[Root.Leader.GetName\].

With their security detail stunned around them, and with armed Vorgons bearing down upon them, \[Root.Leader.GetName\] has to make a choice...

## Options (4)

1. Destroy the Tox Uthat in a transporter stream.
2. Pretend to destroy the Tox Uthat.
3. Bargain to sell the Tox Uthat to them.
4. Any Ferengi worth their lobes could strike a deal here! (Ferengi Only)

## Option 1 of 4: Destroy the Tox Uthat in a transporter stream.

Button text key: `STH_relics_flavour.1603.a`

### Effects

- Remove Relic: Tox Uthat
- **Large Scaling Research Reward:**
  - Research Type: Physics Research
- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.1604](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1604.md)

### Triggers events

- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1604.md) (`STH_relics_flavour.1604`)

## Option 2 of 4: Pretend to destroy the Tox Uthat.

Button text key: `STH_relics_flavour.1603.b`

### Effects

- Remove Relic: Tox Uthat
- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.1604](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1604.md)
  - Trigger event [STH_relics_flavour.1605](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1605.md) after 36000 days (random delay up to 18000 days)

### Triggers events

- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1604.md) (`STH_relics_flavour.1604`)
- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1605.md) (`STH_relics_flavour.1605`)

## Option 3 of 4: Bargain to sell the Tox Uthat to them.

Button text key: `STH_relics_flavour.1603.c`

### Effects

- Massive Fixed Latinum Reward: **yes**
- Remove Relic: Tox Uthat
- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.1607](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1607.md)

### Triggers events

- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1607.md) (`STH_relics_flavour.1607`)

## Option 4 of 4: Any Ferengi worth their lobes could strike a deal here! (Ferengi Only)

Button text key: `STH_relics_flavour.1603.d`

### Requires

The option can only be picked if:

- Country flag *"ferengi_alliance"* is set

### Effects

- Colossal Fixed Latinum Reward: **yes**
- Remove Relic: Tox Uthat
- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.1607](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1607.md)

### Triggers events

- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1607.md) (`STH_relics_flavour.1607`)

## Triggered By (1)

Events that fire this event:

- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1601.md) (`STH_relics_flavour.1601`) - via option 1 "Seize it in the name of the Nagus!", option 2 "Pay their price.", option 3 "Attempt to seize these swindlers - and their goods!"

## Triggers (3)

Events this event fires:

- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1604.md) (`STH_relics_flavour.1604`) - from option 1, option 2
- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1605.md) (`STH_relics_flavour.1605`) - from option 2
- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1607.md) (`STH_relics_flavour.1607`) - from option 3, option 4

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1601.md) (`STH_relics_flavour.1601`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1601.md) (`STH_relics_flavour.1601`)
- depth 1: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1602.md) (`STH_relics_flavour.1602`)
- depth 1: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1603.md) (`STH_relics_flavour.1603`) <- **this event**
- depth 2: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1604.md) (`STH_relics_flavour.1604`)
- depth 2: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1605.md) (`STH_relics_flavour.1605`)
- depth 2: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1607.md) (`STH_relics_flavour.1607`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
