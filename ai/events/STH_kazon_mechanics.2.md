# Sects Apart

- **Type:** Event
- **ID:** `STH_kazon_mechanics.2`
- **Listed in:** [Events > STH_kazon_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-kazon-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_kazon_mechanics&selectedEvent=STH_kazon_mechanics.2](https://www.stnewhorizons.org/events.html?namespace=STH_kazon_mechanics&selectedEvent=STH_kazon_mechanics.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_kazon_mechanics` (faction: kazon, category: misc, 3 events)
- **Title:** Sects Apart (text key `STH_kazon_mechanics.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_kazonCruiser` ([image](https://www.stnewhorizons.org/pictures/kazonCruiser.webp))
- **Source file:** `STH_kazon_mechanics.txt`

## Description

In the face of conflict with the \[From.GetName\], all Sects must put aside their disputes to unite against their common enemy.

The ongoing rebellions that have plagued Kazon society have formally ended.

## Trigger Conditions

The event can only fire if:

- Country flag *"kazon_sects"* is set
- **FROM:**
  - **Not:** Country flag *"kazon_rebel_sect"* is set
- **For any country where:**
  - Country flag *"kazon_rebel_sect"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **For every country:**
  - **Where:**
    - Country flag *"kazon_rebel_sect"* is set
  - **For every owned planet:**
    - Transfer ownership to: Root

## Options (1)

1. We will prevail!

## Option 1 of 1: We will prevail!

Button text key: `STH_kazon_mechanics.2.a`

## Triggered By (1)

Events that fire this event:

- [`STH_kazon_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_kazon_mechanics.1.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_kazon_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_kazon_mechanics.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_kazon_mechanics.1`](https://www.stnewhorizons.org/ai/events/STH_kazon_mechanics.1.md)
- depth 1: [Sects Apart](https://www.stnewhorizons.org/ai/events/STH_kazon_mechanics.2.md) (`STH_kazon_mechanics.2`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
