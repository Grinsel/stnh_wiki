# The Geometry of Change

- **Type:** Event
- **ID:** `sthera.17`
- **Listed in:** [Events > sthera](groups/sthera.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sthera&selectedEvent=sthera.17](https://www.stnewhorizons.org/events.html?namespace=sthera&selectedEvent=sthera.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sthera` (faction: generic, category: misc, 13 events)
- **Title:** The Geometry of Change (text key `sthera.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root.capital_scope`
- **Picture:** `sth_GFX_evt_borgTOSEra` ([image](https://www.stnewhorizons.org/pictures/borgTOSEra.webp))
- **Source file:** `STH_era.txt`

## Description

Perfection is elusive, but it is our purpose. Through the assimilation of new species and the acquisition of more and more data, we are able to reshape both ourself and our vessels.

Geometry will always be at the heart of our... aesthetic, but the techniques we employ to fulfil it continue to evolve.

## Trigger Conditions

The event can only fire if:

- Country flag *"borg_ent"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"borg_ent"*
- Set country flag *"borg_tos"*

## Options (1)

1. Return to primary operations.

## Option 1 of 1: Return to primary operations.

Button text key: `BORG_UNDERSTOOD`

## Triggered By (1)

Events that fire this event:

- [`sth_pulse.5`](sth_pulse.5.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_pulse.5`](sth_pulse.5.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.5`](sth_pulse.5.md)
- depth 1: [A Bold New Era](sthera.1.md) (`sthera.1`)
- depth 1: [A New Era](sthera.13.md) (`sthera.13`)
- depth 1: [A New Era](sthera.14.md) (`sthera.14`)
- depth 1: [A New Era](sthera.15.md) (`sthera.15`)
- depth 1: [The Geometry of Change](sthera.17.md) (`sthera.17`) <- **this event**
- depth 1: [The Geometry of Change](sthera.18.md) (`sthera.18`)
- depth 1: [The Geometry of Change](sthera.19.md) (`sthera.19`)
- depth 1: [A Bold New Era](sthera.2.md) (`sthera.2`)
- depth 1: [A Bold New Era](sthera.3.md) (`sthera.3`)

## Flags set by this event

`borg_tos`

---

[Events index](index.md) | [All areas](../index.md)
