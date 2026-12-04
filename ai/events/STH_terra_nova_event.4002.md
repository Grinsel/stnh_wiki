# Terra Nova

- **Type:** Event
- **ID:** `STH_terra_nova_event.4002`
- **Listed in:** [Events > STH_terra_nova_event](https://www.stnewhorizons.org/ai/events/groups/sth-terra-nova-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.4002](https://www.stnewhorizons.org/events.html?namespace=STH_terra_nova_event&selectedEvent=STH_terra_nova_event.4002)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_terra_nova_event` (faction: generic, category: anomaly, 21 events)
- **Title:** Terra Nova (text key `STH_terra_nova_event.4002.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_terra_nova_2` ([image](https://www.stnewhorizons.org/pictures/terraNova2.webp))
- **Source file:** `STH_anomaly_terraNova.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Not willing to let the Security Officer be kept hostage, Captain \[Root.GetLeaderName\] decides to shuttle in an assault team to enact a rescue.

The assault team is ready and the first part in the plan is initiated. Stun grenades are beamed into the caverns ahead of the assault. The injured officer is located and taken to the extraction point. Captain \[Root.GetLeaderName\] orders the navigation officer to set a course away from the planet, leaving the natives to their own devices.

**Condition** (this text is used if):

- **The owner:**
  - Has Transporters: **no**

## Description variant 2 of 2

Not willing to let the Security Officer be kept hostage, Captain \[Root.GetLeaderName\] decides to beam in an assault team to enact a rescue.

The assault team is ready and the first part in the plan is initiated. Stun grenades are beamed into the caverns ahead of the assault. The injured officer is located and taken to the extraction point. Captain \[Root.GetLeaderName\] orders the navigation officer to set a course away from the planet, leaving the natives to their own devices.

**Condition** (this text is used if):

- **The owner:**
  - Has Transporters: **yes**

## Options (1)

1. Unfortunate.

## Option 1 of 1: Unfortunate.

Button text key: `STH_terra_nova_event.4002.a`

### Effects

- **The fleet:**
  - Set Event Locked: **no**
- **The leader:**
  - +250 Add Experience
- **The owner:**
  - Tiny Fixed Unity Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.401.md) (`STH_terra_nova_event.401`) - via option 2 "Prepare an assault."

## Event Chain

Part of a chain of 19 events linked by triggering. Chain start: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [The Lost Colony](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.10.md) (`STH_terra_nova_event.10`)
- depth 1: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.1.md) (`STH_terra_nova_event.1`)
- depth 2: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.3.md) (`STH_terra_nova_event.3`)
- depth 3: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4.md) (`STH_terra_nova_event.4`)
- depth 4: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.401.md) (`STH_terra_nova_event.401`)
- depth 5: [Terra Nova](https://www.stnewhorizons.org/ai/events/STH_terra_nova_event.4002.md) (`STH_terra_nova_event.4002`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
