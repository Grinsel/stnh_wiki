# Arsenal of Freedom

- **Type:** Event
- **ID:** `STH_arsenalOfFreedom_event.5`
- **Listed in:** [Events > STH_arsenalOfFreedom_event](https://www.stnewhorizons.org/ai/events/groups/sth-arsenaloffreedom-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_arsenalOfFreedom_event&selectedEvent=STH_arsenalOfFreedom_event.5](https://www.stnewhorizons.org/events.html?namespace=STH_arsenalOfFreedom_event&selectedEvent=STH_arsenalOfFreedom_event.5)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_arsenalOfFreedom_event` (faction: generic, category: anomaly, 10 events)
- **Title:** Arsenal of Freedom (text key `STH_arsenalOfFreedom_event.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_arsenalOfFreedom2` ([image](https://www.stnewhorizons.org/pictures/arsenalOfFreedom2.webp))
- **Source file:** `STH_anomaly_arsenalOfFreedom.txt`

## Description

Captain \[Root.GetLeaderName\] and the away team jury-rig several communicators and tricorders to cut through the signal jamming. The Captain requests to speak with the holographic representative again and moments later it appears in the cave while a series of holographic advertisement displays show various alien products behind it.

A conversation with the hologram ensues and it reveals its purpose as a mechanism for facilitating the sale of the planet's primary export - advanced weapon systems - and that the attacks so far have been part of its pre-programmed sales demonstration routine.

The away team is able to surmise that the civilisation responsible for the weapon systems must have been destroyed by their own inventions.

After much negotiation Captain \[Root.GetLeaderName\] is able to persuade the hologram to stand down on the condition that the entire weapon facility is purchased for a vast sum.

The hologram insists on including a series of research documents to the purchase order, increasing the cost by 25% but providing our scientists with a wealth of information.

## Options (1)

1. Excellent job.

## Option 1 of 1: Excellent job.

Button text key: `STH_arsenalOfFreedom_event.5.a`

### Effects

- **The owner:**
  - **Small Scaling Research Reward:**
    - Research Type: Physics Research
- **The owner:**
  - Add Relic: Echo Papa Drone
- **The source:**
  - Set planet flag *"sth_echo_papa_war_factory"*
  - Build: **War Factory**

### Flags set

`sth_echo_papa_war_factory`

## Triggered By (1)

Events that fire this event:

- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`) - via option 2 "Open a channel, let's negotiate."

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.2.md) (`STH_arsenalOfFreedom_event.2`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.3.md) (`STH_arsenalOfFreedom_event.3`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.4.md) (`STH_arsenalOfFreedom_event.4`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.5.md) (`STH_arsenalOfFreedom_event.5`) <- **this event**
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.6.md) (`STH_arsenalOfFreedom_event.6`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.7.md) (`STH_arsenalOfFreedom_event.7`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.8.md) (`STH_arsenalOfFreedom_event.8`)

## Flags set by this event

`sth_echo_papa_war_factory`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
