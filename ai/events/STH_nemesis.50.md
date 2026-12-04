# Shinzon defeated

- **Type:** Event
- **ID:** `STH_nemesis.50`
- **Listed in:** [Events > STH_nemesis](https://www.stnewhorizons.org/ai/events/groups/sth-nemesis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.50](https://www.stnewhorizons.org/events.html?namespace=STH_nemesis&selectedEvent=STH_nemesis.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_nemesis` (faction: generic, category: misc, 49 events)
- **Title:** Shinzon defeated (text key `STH_nemesis.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starshipExplosion` ([image](https://www.stnewhorizons.org/pictures/starshipExplosion.webp))
- **Source file:** `STH_nemesis_events.txt`

## Description

The battle was fierce and many lives were lost as the fleets clashed, but finally the Scimitar lay defeated and with its Thalaron core going critical exploded into countless pieces of debris bringing an end to the rebellion and the threat that Shinzon posed to the galaxy.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"nemesis_defeated"* is set
  - Country flag *"nemesis_battle_flag_complete"* is set
- **FromFromFrom:**
  - Fleet flag *"shinzons_scimitar"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"nemesis_defeated"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"shinzon_rebellion_country"* is set
  - Destroy country: yes
- **For every country:**
  - **Where:**
    - Country flag *"reman_rebellion_country"* is set
  - Destroy country: yes
- **Every Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Nemesis Battle
  - Remove planet flag *"nemesis_battle"*
- **For every system:**
  - **Where:**
    - Star flag *"nemesis_battle_system"* is set
  - Remove star flag *"nemesis_battle_system"*
- **If the following is true:**
  - **For any country where:**
    - **For any owned leader where:**
      - Leader flag *"nemesis_leader"* is set
- **Then do:**
  - Set country flag *"nemesis_leader_survived"*
- **Otherwise, if:**
  - **For any country where:**
    - **For any owned leader where:**
      - **Not:** Leader flag *"nemesis_leader"* is set
- **Then do:**
  - Set country flag *"nemesis_leader_dead"*

## Options (1)

1. Good News.

## Option 1 of 1: Good News.

Button text key: `sth_good_news`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"sth_nemesis_target_country"* is set
  - End event chain: *"sth_nemesis_chain"*
  - Remove country flag *"sth_nemesis_target_country"*
  - Trigger event [STH_nemesis.51](https://www.stnewhorizons.org/ai/events/STH_nemesis.51.md) after 5 days (random delay up to 1 days)
  - Set country flag *"nemesis_battle_flag_complete"*

### Triggers events

- [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.51.md) (`STH_nemesis.51`)

### Flags set

`nemesis_battle_flag_complete`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_fleet_destroyed_perp`

## Triggers (1)

Events this event fires:

- [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.51.md) (`STH_nemesis.51`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 9.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [The Reman Question](https://www.stnewhorizons.org/ai/events/STH_nemesis.20.md) (`STH_nemesis.20`)
- depth 5: [The Reman Problem](https://www.stnewhorizons.org/ai/events/STH_nemesis.30.md) (`STH_nemesis.30`)
- depth 6: [The Reman Free State](https://www.stnewhorizons.org/ai/events/STH_nemesis.53.md) (`STH_nemesis.53`)
- depth 7: [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`)
- depth 8: [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.51.md) (`STH_nemesis.51`)
- depth 9: [Shinzon defeated](https://www.stnewhorizons.org/ai/events/STH_nemesis.50.md) (`STH_nemesis.50`) <- **this event**

## Situation log event chains

This event starts, advances, checks or ends these situation-log event chains (quest entries):

### `sth_nemesis_chain`

- **Title:** none in the data
- **Picture:** `sth_GFX_evt_romulanCapital`
- **Source file:** `STH_romulan_event_chains.txt`
- **Other events referring to it (4):** [Urgent Message from Romulus](https://www.stnewhorizons.org/ai/events/STH_nemesis.35.md) (`STH_nemesis.35`), [Reman Scimitar Victorious](https://www.stnewhorizons.org/ai/events/STH_nemesis.46.md) (`STH_nemesis.46`), [Incoming hail from Remus](https://www.stnewhorizons.org/ai/events/STH_nemesis.52.md) (`STH_nemesis.52`), [\[nemesis_leader.GetName\] killed in action](https://www.stnewhorizons.org/ai/events/STH_nemesis.56.md) (`STH_nemesis.56`)

## Flags set by this event

`nemesis_battle_flag_complete`, `nemesis_defeated`, `nemesis_leader_dead`, `nemesis_leader_survived`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
