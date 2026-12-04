# STH_terranempire_flavour.25

- **Type:** Event
- **ID:** `STH_terranempire_flavour.25`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.25](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Source file:** `STH_terranempire_flavour_events.txt`

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Country flag *"terran_empire"* is set
  - **For any owned leader where:**
    - **The species:**
      - Species class is **Humanoid**
    - Is Stnh Commander: OR Leader Class: Scientist
  - Has authority type **Imperial**
  - heir exists
- **Then do:**
  - Trigger event [STH_terranempire_flavour.20](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.20.md)
- **Otherwise:**
  - Trigger event [STH_terranempire_flavour.25](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) after 28000 days (random delay up to 14000 days)

## Triggered By (8)

Events that fire this event:

- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.21.md) (`STH_terranempire_flavour.21`) - via option 1 "Long live \[From.GetName\]!"
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.22.md) (`STH_terranempire_flavour.22`) - via option 1 "Long live \[Root.Ruler.GetName\]!"
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.23.md) (`STH_terranempire_flavour.23`) - via option 1 "Long live \[Root.GetHeirName\]!"
- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.24.md) (`STH_terranempire_flavour.24`) - via option 1 "Long live \[From.GetName\]!"
- [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) - via its own effects (not a specific option)
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`) - via option 1 "Foolish subjects, I rule this Empire!"
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.66.md) (`STH_terranempire_flavour.66`) - via option 1 "They will be coming."
- [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.75.md) (`STH_terranempire_flavour.75`) - via option 1 "That could have gone better."

## Triggers (2)

Events this event fires:

- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.20.md) (`STH_terranempire_flavour.20`) - from the event's own effects (not a specific option)
- [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`)
- depth 3: [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
