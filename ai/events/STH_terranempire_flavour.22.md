# The Coup

- **Type:** Event
- **ID:** `STH_terranempire_flavour.22`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.22](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.22)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Coup (text key `STH_terranempire_flavour.22.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `STH_emperorAssassination3` ([image](https://www.stnewhorizons.org/pictures/emperorAssassination3.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Having decided to not just sit and wait for \[From.GetName\] to find them, the \[Root.GetRulerTitle\] and the \[Root.GetHeirTitle\] have taken a large regiment of the Imperial Guard and departed to seek confrontation with the rogue \[Root.GetCaptainTitle\] \[From.GetHerHim\]self.

They have encountered \[From.GetName\] in one of the corridors near the throne room, and, as a fierce firefight started, \[Root.Ruler.GetName\] used the automated defense systems to wipe out entire squadron of the attackers, including \[From.GetName\]. Without their leader, \[Root.GetCaptainTitle\] \[From.GetName\]'s remaining troops were cornered and systematically eliminated by the loyalists.

\[Root.Ruler.GetName\] retains \[Root.Ruler.GetHerHis\] status as the \[Root.GetRulerTitle\] of the \[Root.GetName\].

## Options (1)

1. Long live \[Root.Ruler.GetName\]!

## Option 1 of 1: Long live \[Root.Ruler.GetName\]!

Button text key: `STH_terranempire_flavour.22.a`

### Effects

- **The source:**
  - **Kill leader:**
    - Show Notification: **no**
- Huge Fixed Unity Reward: **yes**
- ***Behind the scenes:***
  - Trigger event [STH_terranempire_flavour.25](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) after 28000 days (random delay up to 14000 days)

### Triggers events

- [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md)

## Triggered By (1)

Events that fire this event:

- [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.20.md) (`STH_terranempire_flavour.20`) - via option 1 "Protect the \[Root.GetRulerTitle\]!", option 2 "\[Root.Ruler.GetName\]'s reign has lasted long enough."

## Triggers (1)

Events this event fires:

- [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) - from option 1

## Event Chain

Part of a chain of 27 events linked by triggering. Chain start: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_terranempire_flavour.45`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.45.md)
- depth 1: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.50.md) (`STH_terranempire_flavour.50`)
- depth 2: [The Interregnum](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.62.md) (`STH_terranempire_flavour.62`)
- depth 3: [`STH_terranempire_flavour.25`](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md)
- depth 4: [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.22.md) (`STH_terranempire_flavour.22`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
