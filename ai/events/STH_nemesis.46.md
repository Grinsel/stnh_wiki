# Reman Scimitar Victorious

- **Type:** Event
- **ID:** `STH_nemesis.46`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.46](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.46)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Reman Scimitar Victorious (text key `STH_nemesis.46.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fedshipDestroyed` ([image](https://www.stnewhorizons.org/pictures/fedshipDestroyed.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The failure of \[nemesis_ship.GetName\] to reach freedom before it was attacked and destroyed by the Scimitar and its destruction has caused concern across \[Root.GetName\]. Fleets have been put on alert for any further sign of the Scimitar leaving Romulan space.

It appears the Romulan military has taken this moment to rise up and reclaim the Empire in the name of the Romulan people. It is clear this is now an internal matter for the Romulan's to deal with.

## Description variant 2 of 2

Our long range scanners are picking up the destruction following what appears to have been a brief battle involving one of our neighbours and a mysterious vessel claiming to be of Reman design. Whatever has occurred seems to now be an internal matter for the Romulans to deal with.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"nemesis_ship"*
- **Pick a random owned ship:**
  - **Where:**
    - Ship flag *"nemesis_ship"* is set
  - Remember this as target *"nemesis_ship"*
- **Every Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Nemesis Battle
  - Remove planet flag *"nemesis_battle"*
- **For every system:**
  - **Where:**
    - Star flag *"nemesis_battle_system"* is set
  - Remove star flag *"nemesis_battle_system"*
- **If the following is true:**
  - Country flag *"sth_nemesis_target_country"* is set
- **Then do:**
  - End event chain: *"sth_nemesis_chain"*
  - Remove country flag *"sth_nemesis_target_country"*

## Options (2)

1. Understood.
2. Understood.

## Option 1 of 2: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- Country flag *"sth_nemesis_target_country"* is set

### Effects

- **The owner:**
  - Medium Fixed Unity Cost: **yes**

## Option 2 of 2: Understood.

Button text key: `sth_understood`

### Shows if

The option is only shown if:

- **Not:** Country flag *"sth_nemesis_target_country"* is set

## Triggered By (1)

Events that fire this event:

- [Ship Fails to escape](https://www.stnewhorizons.org/ai/events/STH_nemesis.45.md) (`STH_nemesis.45`) - via option 1 "Terrible news."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Ship Fails to escape](https://www.stnewhorizons.org/ai/events/STH_nemesis.45.md) (`STH_nemesis.45`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Ship Fails to escape](https://www.stnewhorizons.org/ai/events/STH_nemesis.45.md) (`STH_nemesis.45`)
- depth 1: [Reman Scimitar Victorious](https://www.stnewhorizons.org/ai/events/STH_nemesis.46.md) (`STH_nemesis.46`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sth_nemesis_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_romulanCapital`
- **Source file:** `STH_romulan_event_chains.txt`
- **Other events referring to it (4):** [Urgent Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_nemesis.35.md) (`STH_nemesis.35`), [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.50.md) (`STH_nemesis.50`), [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`), [\[nemesis_leader.GetName\] killed in action](https://www.stnewhorizons.org/ai/events/STH_nemesis.56.md) (`STH_nemesis.56`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
