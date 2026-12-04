# Arsenal of Freedom

- **Type:** Event
- **ID:** `STH_arsenalOfFreedom_event.4`
- **Listed in:** [Events > STH_arsenalOfFreedom_event](https://www.stnewhorizons.org/ai/events/groups/sth-arsenaloffreedom-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_arsenalOfFreedom_event&selectedEvent=STH_arsenalOfFreedom_event.4](https://www.stnewhorizons.org/events.html?namespace=STH_arsenalOfFreedom_event&selectedEvent=STH_arsenalOfFreedom_event.4)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_arsenalOfFreedom_event` (faction: generic, category: anomaly, 10 events)
- **Title:** Arsenal of Freedom (text key `STH_arsenalOfFreedom_event.4.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `sth_GFX_evt_arsenalOfFreedom3` ([image](https://www.stnewhorizons.org/pictures/arsenalOfFreedom3.webp))
- **Source file:** `STH_anomaly_arsenalOfFreedom.txt`

## Description

Captain \[Root.GetLeaderName\] and the away team execute a heroic guerrilla campaign against the source of the surface combat drones, an automated factory still pristine and decorated with alien advertisements. After a protracted phaser fight through the bowels of the factory the away team reaches the central computer core and successfully destroys the entire factory defence network, but not before a power relay explodes, killing Captain \[Root.GetLeaderName\].

In orbit the weapon platform stutters to inactivity moments after collapsing the shields of the \[Root.GetFleetName\], and falls into the atmosphere disintegrating on re-entry.

The factory on the surface begins to suffer a cascade failure in its matter/antimatter generator. The away team beams out moments before the factory site is vaporised.

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_arsenalOfFreedom_event.4.a`

### Effects

- **Kill leader:**
  - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`) - via option 1 "Shields up, return fire!"

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.1.md) (`STH_arsenalOfFreedom_event.1`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.2.md) (`STH_arsenalOfFreedom_event.2`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.3.md) (`STH_arsenalOfFreedom_event.3`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.4.md) (`STH_arsenalOfFreedom_event.4`) <- **this event**
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.5.md) (`STH_arsenalOfFreedom_event.5`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.6.md) (`STH_arsenalOfFreedom_event.6`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.7.md) (`STH_arsenalOfFreedom_event.7`)
- depth 1: [Arsenal of Freedom](https://www.stnewhorizons.org/ai/events/STH_arsenalOfFreedom_event.8.md) (`STH_arsenalOfFreedom_event.8`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
