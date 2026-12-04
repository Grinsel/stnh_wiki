# The Coup!

- **Type:** Event
- **ID:** `STH_romulan_flavour.5`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.5](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** The Coup! (text key `STH_romulan_flavour.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCapital` ([image](https://www.stnewhorizons.org/pictures/romulanCapital.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

The attempt on \[Root.GetRulerTitle\] \[ruler.GetName\]'s life did not take long to manifest itself. Shortly after landing at \[ruler.GetHerHis\] private residence on the edge of the Forest of Ath'reshaar, \[ruler.GetName\] and \[ruler.GetHerHis\] personal guard came under fire from a team of cloaked special forces operatives.

Unaware that their defensive posture had been leaked to \[plotLeader.GetName\]-aligned elements of Tal Shiar, the team had already deployed a series of stealthed mines killing most of the defenders.

The subsequent firefight was short and within minutes the defenders had all been killed or captured.

Surprisingly, \[ruler.GetName\] \[ruler.GetHerHim\]self was able to activate an emergency transport beacon in time to avoid capture. Forced into hiding, \[ruler.GetSheHe\] transmits a number of broadcasts across all \[Root.Capital.GetName\] denouncing \[plotLeader.GetName\]'s coup.

The broadcasts continue for several weeks as \[plotLeader.GetName\]'s allies secure themselves in power with each new message showing \[ruler.GetName\]'s behaviour more and more unbalanced and erratic.

\[ruler.GetName\]'s mental state slides further into madness and despair, and the people are soon convinced of the propaganda justifying the coup as a defence of Romulus from the clutches of an insane \[Root.GetRulerTitle\].

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"ruler"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"plotLeader"* is set
  - Remember this as target *"plotLeader"*

## Options (1)

1. The people support \[plotLeader.GetName\].

## Option 1 of 1: The people support \[plotLeader.GetName\].

Button text key: `STH_romulan_flavour.5.a`

### Effects

- Apply modifier **"A United People"** for 3600 days
- **The source's source:**
  - **Kill leader:**
    - Show Notification: **no**
- Assign leader: The source
- **Target "plotLeader":**
  - Gain trait: **Revered**

## Triggered By (1)

Events that fire this event:

- [Coup Rumblings](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1.md) (`STH_romulan_flavour.1`) - via option 1 "Vigilance!"

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Coup Rumblings](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1.md) (`STH_romulan_flavour.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Coup Rumblings](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1.md) (`STH_romulan_flavour.1`)
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2.md) (`STH_romulan_flavour.2`)
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.3.md) (`STH_romulan_flavour.3`)
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.4.md) (`STH_romulan_flavour.4`)
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.5.md) (`STH_romulan_flavour.5`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
