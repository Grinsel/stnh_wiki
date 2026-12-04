# The Coup

- **Type:** Event
- **ID:** `STH_terranempire_flavour.23`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.23](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Coup (text key `STH_terranempire_flavour.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `STH_emperorAssassination5` ([image](https://www.stnewhorizons.org/pictures/emperorAssassination5.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Despite their best efforts, the protectors and automated defense systems of the Palace were unable to stop \[Root.GetCaptainTitle\] \[From.GetName\] from reaching the throne room. A short firefight has followed, in which \[Root.GetRulerTitle\] \[Root.Ruler.GetName\] was killed by the attackers. However, \[Root.GetHeirTitle\] \[Root.GetHeirName\] was able to pick up and activate \[Root.GetRulerTitle\]'s emergency transporter device, teleporting away to the reserve security command center. From there, the \[Root.GetHeirTitle\] has rallied remaining loyal guards and led a counterattack on the throne room, eventually managing to suppress the renegades' resistance and kill \[From.GetName\] in the process.

With \[Root.Ruler.GetName\] dead and the uprising crushed, by the right of succession \[Root.GetHeirName\] is now the new leader of the \[Root.GetName\].

## Options (1)

1. Long live \[Root.GetHeirName\]!

## Option 1 of 1: Long live \[Root.GetHeirName\]!

Button text key: `STH_terranempire_flavour.23.a`

### Effects

- **Kill leader:**
  - Ruler: **yes**
  - Show Notification: **no**
  - Heir: **no**
- **The source:**
  - **Kill leader:**
    - Show Notification: **no**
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
- depth 4: [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.23.md) (`STH_terranempire_flavour.23`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
