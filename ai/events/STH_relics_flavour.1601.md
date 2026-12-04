# Tox Uthat

- **Type:** Event
- **ID:** `STH_relics_flavour.1601`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1601](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.1601)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Tox Uthat (text key `STH_relics_flavour.1601.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tox_uthat` ([image](https://www.stnewhorizons.org/pictures/tox_uthat.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

Aliens portraying themselves to be a team of archaeologists say they have uncovered a mysterious artifact of unrivaled power from the future.

Called the 'Tox Uthat', they have quantum dated it to some point centuries from now, and they believe it is a quantum phase inhibitor that can cause all fusion within a star to cease, effectively ending that star's life.

They are offering it for sale for a substantial sum.

## Options (4)

1. Seize it in the name of the Nagus!
2. Pay their price.
3. Attempt to seize these swindlers - and their goods!
4. We are not interested in this artifact.

## Option 1 of 4: Seize it in the name of the Nagus!

Button text key: `STH_relics_flavour.1601.a`

### Shows if

The option is only shown if:

- Country flag *"ferengi_alliance"* is set

### Effects

- Add Relic: Tox Uthat
- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.1603](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1603.md) after 1800 days (random delay up to 1800 days)

### Triggers events

- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1603.md) (`STH_relics_flavour.1603`)

## Option 2 of 4: Pay their price.

Button text key: `STH_relics_flavour.1601.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Latinum
  - Value: more than 249

### Effects

- Gain Latinum -250
- Add Relic: Tox Uthat
- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.1603](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1603.md) after 1800 days (random delay up to 1800 days)

### Triggers events

- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1603.md) (`STH_relics_flavour.1603`)

## Option 3 of 4: Attempt to seize these swindlers - and their goods!

Button text key: `STH_relics_flavour.1601.c`

### Requires

The option can only be picked if:

- Has **Fanatic Militarist** ethic OR Has **Militarist** ethic OR Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - Add Relic: Tox Uthat
      - Trigger event [STH_relics_flavour.1603](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1603.md) after 1800 days (random delay up to 1800 days)
    - **1:**
      - Trigger event [STH_relics_flavour.1602](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1602.md)

### Triggers events

- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1602.md) (`STH_relics_flavour.1602`)
- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1603.md) (`STH_relics_flavour.1603`)

## Option 4 of 4: We are not interested in this artifact.

Button text key: `STH_relics_flavour.1601.d`

## Triggers (2)

Events this event fires:

- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1602.md) (`STH_relics_flavour.1602`) - from option 3
- [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1603.md) (`STH_relics_flavour.1603`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1601.md) (`STH_relics_flavour.1601`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1601.md) (`STH_relics_flavour.1601`) <- **this event**
- depth 1: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1602.md) (`STH_relics_flavour.1602`)
- depth 1: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1603.md) (`STH_relics_flavour.1603`)
- depth 2: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1604.md) (`STH_relics_flavour.1604`)
- depth 2: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1605.md) (`STH_relics_flavour.1605`)
- depth 2: [Tox Uthat](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.1607.md) (`STH_relics_flavour.1607`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
