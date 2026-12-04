# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.501`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.501](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.501)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_terra_nova_3` ([image](https://www.stnewhorizons.org/pictures/terraNova3.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description

Angered by the unprovoked attack on the away team and losing an officer, Captain \[Root.GetName\] orders the remaining ship's security complement outfitted with heavy weapons and given shoot-to-kill orders on all inhabitants of the planet.

The first away team secure the colony as a second wave of reinforcements start to land.

Captain \[Root.GetName\] leads one of the assault teams and proceeds into the caves.

The assault lasts for an hour, the natives are all but wiped out, while the \[Root.GetFleetName\] crew suffered only minor injuries.

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `STH_terra_nova_event.501.a`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **The leader:**
  - +250 Add Experience
- **The owner:**
  - Small Fixed Unity Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) (`STH_terra_nova_event.5`) - via option 1 "Eliminate the threat."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.5.md) (`STH_terra_nova_event.5`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.501.md) (`STH_terra_nova_event.501`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
