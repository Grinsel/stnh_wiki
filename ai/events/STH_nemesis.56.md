# \[nemesis_leader.GetName\] killed in action

- **Type:** Event
- **ID:** `STH_nemesis.56`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.56](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.56)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** \[nemesis_leader.GetName\] killed in action (text key `STH_nemesis.56.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

Terrible news! Despite putting up a valiant fight against Shinzon \[nemesis_leader.GetName\] and their ship were defeated in battle.

Shinzon is now free to continue his reign of terror.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"nemesis_defeated"* is set
- Country flag *"sth_nemesis_target_country"* is set
- FROM exists
- **FROM:**
  - Is Stnh Commander: **yes**
  - Leader flag *"nemesis_leader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"nemesis_defeated"*
- **If the following is true:**
  - **For any country where:**
    - **For any owned leader where:**
      - Leader flag *"donatra_leader"* is set
- **Then do:**
  - Set country flag *"donatra_survived"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- End event chain: *"sth_nemesis_chain"*
- Remove country flag *"sth_nemesis_target_country"*
- **Every Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Nemesis Battle
  - Remove planet flag *"nemesis_battle"*
- **For every system:**
  - **Where:**
    - Star flag *"nemesis_battle_system"* is set
  - Remove star flag *"nemesis_battle_system"*
- Trigger event [STH_nemesis.51](https://www.stnewhorizons.org/ai/events/STH_nemesis.51.md) after 5 days (random delay up to 1 days)
- Trigger event [STH_nemesis.53](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) after 20 days (random delay up to 5 days)

### Triggers events

- [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.51.md) (`STH_nemesis.51`)
- [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`

## Triggers (2)

Events this event fires:

- [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.51.md) (`STH_nemesis.51`) - from option 1
- [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 7.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`)
- depth 7: [\[nemesis_leader.GetName\] killed in action](https://www.stnewhorizons.org/ai/events/STH_nemesis.56.md) (`STH_nemesis.56`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sth_nemesis_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_romulanCapital`
- **Source file:** `STH_romulan_event_chains.txt`
- **Other events referring to it (4):** [Urgent Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_nemesis.35.md) (`STH_nemesis.35`), [Reman Scimitar Victorious](https://www.stnewhorizons.org/ai/events/STH_nemesis.46.md) (`STH_nemesis.46`), [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.50.md) (`STH_nemesis.50`), [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`)

## Flags set by this event

`donatra_survived`, `nemesis_defeated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
