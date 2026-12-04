# Assassination Attempt

- **Type:** Event
- **ID:** `STH_terranempire_flavour.13`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.13](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.13)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** Assassination Attempt (text key `STH_terranempire_flavour.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `STH_terranAssassination3` ([image](https://www.stnewhorizons.org/pictures/terranAssassination3.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

After a brutal fight with multiple casualties on both sides, \[From.GetName\] has been stunned by one of \[Root.Leader.GetName\]'s loyal guards. An intense torture of everyone who supported the traitor has followed, and when \[Root.Leader.GetName\] was satisfied with it, \[From.GetName\] and \[From.GetHerHis\] followers were executed. \[Root.Leader.GetName\] retains command of the \[Root.GetFleetName\].

During the combat, \[Root.Leader.GetName\] has been severely injured and, despite efforts of the \[Root.GetFleetName\] medical staff, will retain some of those wounds for the rest of their life.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_terranempire_flavour.13.a`

### Effects

- **The leader:**
  - Gain trait: **Maimed**

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_terranempire_flavour.14](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md) after 27200 days (random delay up to 14500 days)
  - **The source:**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.10.md) (`STH_terranempire_flavour.10`) - via option 1 "The strongest shall prevail!"

## Triggers (1)

Events this event fires:

- [`STH_terranempire_flavour.14`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.10.md) (`STH_terranempire_flavour.10`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.10.md) (`STH_terranempire_flavour.10`)
- depth 1: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.11.md) (`STH_terranempire_flavour.11`)
- depth 1: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.12.md) (`STH_terranempire_flavour.12`)
- depth 1: [Assassination Attempt](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.13.md) (`STH_terranempire_flavour.13`) <- **this event**
- depth 1: [`STH_terranempire_flavour.14`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.14.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
