# The Coup!

- **Type:** Event
- **ID:** `STH_romulan_flavour.3`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.3](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** The Coup! (text key `STH_romulan_flavour.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCapital` ([image](https://www.stnewhorizons.org/pictures/romulanCapital.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

The attempt on \[Root.GetRulerTitle\] \[ruler.GetName\]'s life did not take long to manifest itself. Shortly after landing at \[ruler.GetHerHis\] private residence on the edge of the Forest of Ath'reshaar, \[ruler.GetName\] and \[ruler.GetHerHis\] personal guard came under fire from a team of cloaked special forces operatives.

Unaware that their assault plan had been leaked to loyalist elements of military, the team had already deployed a series of stealthed forcefield generators in the area, absorbing the brunt of the attack and providing the guard with enough time to deploy a tetryon bomb disabling the assaulting force's cloaks.

The subsequent firefight was short and within minutes the attackers had all been killed or captured.

Unsurprisingly \[plotLeader.GetName\] \[plotLeader.GetHerHim\]self was subsequently found to have gone into hiding, having felt it wise to hedge \[plotLeader.GetHerHis\] bets on the success of the assault.

Broadcasting from a secret location, \[plotLeader.GetSheHe\] continued to air \[plotLeader.GetHerHis\] treachery to all \[Root.Capital.GetName\] for several days before mysteriously going silent.

The legitimate government remains in firm control of \[Root.Capital.GetName\], though the \[Root.GetSpeciesAdj\] people themselves remain bitterly divided in their support.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"ruler"*
- **Pick a random owned leader:**
  - **Where:**
    - Leader flag *"plotLeader"* is set
  - Remember this as target *"plotLeader"*

## Options (1)

1. \[ruler.GetName\] rules, but the Empire is divided.

## Option 1 of 1: \[ruler.GetName\] rules, but the Empire is divided.

Button text key: `STH_romulan_flavour.3.a`

### Effects

- Apply modifier **"A Divided People"** for 3600 days
- **The source:**
  - **Kill leader:**
    - Show Notification: **no**
- **The leader:**
  - Gain trait: **Reviled**

## Triggered By (1)

Events that fire this event:

- [Coup Rumblings](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1.md) (`STH_romulan_flavour.1`) - via option 1 "Vigilance!"

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Coup Rumblings](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1.md) (`STH_romulan_flavour.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Coup Rumblings](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1.md) (`STH_romulan_flavour.1`)
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2.md) (`STH_romulan_flavour.2`)
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.3.md) (`STH_romulan_flavour.3`) <- **this event**
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.4.md) (`STH_romulan_flavour.4`)
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.5.md) (`STH_romulan_flavour.5`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
