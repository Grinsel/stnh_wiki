# The Coup

- **Type:** Event
- **ID:** `STH_terranempire_flavour.24`
- **Listed in:** [Events > STH_terranempire_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-terranempire-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.24](https://www.stnewhorizons.org/events.html?namespace=STH_terranempire_flavour&selectedEvent=STH_terranempire_flavour.24)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_terranempire_flavour` (faction: mirror, category: misc, 30 events)
- **Title:** The Coup (text key `STH_terranempire_flavour.24.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `STH_emperorAssassination4` ([image](https://www.stnewhorizons.org/pictures/emperorAssassination4.webp))
- **Source file:** `STH_terranempire_flavour_events.txt`

## Description

Despite their best efforts, the protectors and automated defense systems of the Palace were unable to stop \[Root.GetCaptainTitle\] \[From.GetName\] from reaching the throne room. In a following short, but intense firefight most of the \[Root.GetRulerTitle\]'s personal guards were killed by the attackers. Being outnumbered and outgunned, \[Root.Ruler.GetName\] has activated an emergency transporter device, teleporting \[Root.Ruler.GetHerHim\]self away to safety.

Left alone for \[From.GetName\]'s justice, \[Root.GetHeirTitle\] \[Root.GetHeirName\] managed to convince the \[Root.GetCaptainTitle\] that they are more useful to \[From.GetHerHim\] alive than dead. Using \[Root.GetHeirTitle\]'s knowledge of the Palace, the renegades have pinpointed the location of the reserve security command center as target of the emergency beamout system. A signal jammer was activated to prevent further transportations, and then \[Root.GetHeirName\], along with \[From.GetName\]'s first officer, has personally led a strike team to capture \[Root.Ruler.GetName\].

Having the \[Root.GetRulerTitle\] executed, \[From.GetName\] has proclaimed \[From.GetHerHim\]self a new leader of the \[Root.GetName\], with \[Root.GetHeirName\] standing by \[From.GetHerHis\] side as the \[Root.GetHeirTitle\].

## Options (1)

1. Long live \[From.GetName\]!

## Option 1 of 1: Long live \[From.GetName\]!

Button text key: `STH_terranempire_flavour.24.a`

**Tooltip:** *\[Root.Ruler.GetName\] dies. \[From.GetName\] becomes the leader of the \[Root.GetName\].* (key `terran_emperor_successful2_assassination_tooltip.name`)

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_terranempire_flavour.25](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.25.md) after 28000 days (random delay up to 14000 days)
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
- depth 4: [The Coup](https://www.stnewhorizons.org/ai/events/STH_terranempire_flavour.24.md) (`STH_terranempire_flavour.24`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
