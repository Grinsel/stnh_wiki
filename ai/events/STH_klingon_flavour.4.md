# Leadership Challenge

- **Type:** Event
- **ID:** `STH_klingon_flavour.4`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.4](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.4)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** Leadership Challenge (text key `STH_klingon_flavour.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_klingonLeadership3` ([image](https://www.stnewhorizons.org/pictures/klingonLeadership3.webp))
- **Source file:** `STH_klingon_flavour_events.txt`

## Description

Captain \[Root.GetLeaderName\] draws a disruptor pistol and an instant later \[challengingOfficer.GetName\]'s tortured writhing form is vaporised in a cascade of disintegrating molecules. The bridge crew stand in silence until, at last, the Captain orders them to their stations, a fanged grin forming on \[officer.GetHerHis\] face.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*

## Options (1)

1. Discipline must be enforced.

## Option 1 of 1: Discipline must be enforced.

Button text key: `STH_klingon_flavour.4.a`

### Effects

- **The owner:**
  - Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_klingon_flavour.0](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md) after 7000 days (random delay up to 5000 days)

### Triggers events

- [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "challengingOfficer":**
    - Set House Temp Flag: **yes**
    - Set House Honour Impact: **yes**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`) - via option 1 "The challenge is accepted!"

## Triggers (1)

Events this event fires:

- [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.2.md) (`STH_klingon_flavour.2`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.3.md) (`STH_klingon_flavour.3`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.4.md) (`STH_klingon_flavour.4`) <- **this event**
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.5.md) (`STH_klingon_flavour.5`)
- depth 1: [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
