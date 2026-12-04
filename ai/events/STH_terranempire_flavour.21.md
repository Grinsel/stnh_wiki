# The Coup

- **Type:** Event
- **ID:** `STH_terranempire_flavour.21`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.21](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Coup (text key `STH_terranempire_flavour.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `STH_emperorAssassination2` ([image](https://www.stnewhorizons.org/pictures/emperorAssassination2.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Despite their best efforts, the protectors and automated defense systems of the Palace were unable to stop \[Root.GetCaptainTitle\] \[From.GetName\] from reaching the throne room. In a following short but intense firefight \[Root.GetHeirTitle\] \[Root.GetHeirName\] was killed by the attackers. Being outnumbered and outgunned, \[Root.GetRulerTitle\] \[Root.Ruler.GetName\] had attempted to activate an emergency transporter device. However, \[Root.GetCaptainTitle\]'s men had already activated a signal jammer on the Palace territory, which prevented the transporter from locking on \[Root.Ruler.GetName\]'s signature. The remaining guards were quickly overwhelmed, and \[Root.Ruler.GetName\] did not survive.

As both of \[From.GetHerHis\] opponents lie dead at \[From.GetHerHis\] feet, \[From.GetName\] has proclaimed \[From.GetHerHim\]self a new leader of the \[Root.GetName\].

## Options (1)

1. Long live \[From.GetName\]!

## Option 1 of 1: Long live \[From.GetName\]!

Button text key: `STH_terranempire_flavour.21.a`

**Tooltip:** *\[Root.Ruler.GetName\] dies. \[Root.Heir.GetName\] dies. \[From.GetName\] becomes the leader of the \[Root.GetName\].* (key `terran_emperor_successful1_assassination_tooltip.name`)

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_terranempire_flavour.25](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) after 28000 days (random delay up to 14000 days)
  - **Kill leader:**
    - Ruler: **yes**
    - Show Notification: **no**
    - Heir: **yes**
  - **Kill leader:**
    - Ruler: **yes**
    - Show Notification: **no**
    - Heir: **no**
  - Set Leader: TerranContendor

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
- depth 4: [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.21.md) (`STH_terranempire_flavour.21`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
