# Ushaan

- **Type:** Event
- **ID:** `STH_andorian_flavour.5`
- **Listed in:** [Events > STH_andorian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-andorian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.5](https://www.stnewhorizons.org/events.html?namespace=STH_andorian_flavour&selectedEvent=STH_andorian_flavour.5)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_andorian_flavour` (faction: andorian, category: misc, 31 events)
- **Title:** Ushaan (text key `STH_andorian_flavour.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_andorianUshaan` ([image](https://www.stnewhorizons.org/pictures/andorianUshaan.webp))
- **Source file:** `STH_andorian_flavour_events.txt`

## Description

\[officerA.GetName\] and \[officerB.GetName\] stand in the arena fashioned aboard the \[Root.GetFleetName\]'s flagship.

'I wish you a swift death Captain,' \[officerB.GetName\] shouts, and motions for \[officerA.GetName\] to make the first move.

Captain \[officerA.GetName\] draws \[officerA.GetHerHis\] ushaan-tor and lunges directly at \[officerB.GetName\], who parries effortlessly. The clang of blade against blade echoes throughout the chamber, the audience silent.

Both parties begin to grunt heavily as the battle progresses. A glancing boot catches Captain \[officerA.GetName\] in the chest, pushing \[officerA.GetHerHim\] back towards the edge, though granting each moment of respite.

\[officerB.GetName\] launches into a flurry of tired blows towards \[officerA.GetName\], who deflects them as \[officerA.GetSheHe\] awaits an opening. Suddenly \[officerA.GetName\]'s eyes go wide in panic as \[officerA.GetSheHe\] misjudges a thrust. \[officerB.GetName\]'s ushaan-tor is thrust into \[officerA.GetName\]'s chest and moments later \[officerA.GetSheHe\] falls to the floor, dead.

## Options (1)

1. Victory to \[officerB.GetName\].

## Option 1 of 1: Victory to \[officerB.GetName\].

Button text key: `STH_andorian_flavour.5.a`

### Effects

- **Target "officerA":**
  - **Kill leader:**
    - Class: Commander
    - Show Notification: **yes**
- **Target "officerB":**
  - Gain trait: **Resilient**
  - +500 Add Experience

## Triggered By (1)

Events that fire this event:

- [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.1.md) (`STH_andorian_flavour.1`) - via option 1 "Acknowledged."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.1.md) (`STH_andorian_flavour.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.1.md) (`STH_andorian_flavour.1`)
- depth 1: [`STH_andorian_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.0.md)
- depth 1: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.2.md) (`STH_andorian_flavour.2`)
- depth 1: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.3.md) (`STH_andorian_flavour.3`)
- depth 1: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.4.md) (`STH_andorian_flavour.4`)
- depth 1: [Ushaan](https://www.stnewhorizons.org/ai/events/STH_andorian_flavour.5.md) (`STH_andorian_flavour.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
