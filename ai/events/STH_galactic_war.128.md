# Contact lost with remote relay station

- **Type:** Event
- **ID:** `STH_galactic_war.128`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.128](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.128)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Contact lost with remote relay station (text key `STH_galactic_war.108.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_battle_binary_2` ([image](https://www.stnewhorizons.org/pictures/battle_of_the_binary_2.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

One of our long range relay stations in the Eagle-12 system has stopped reporting in. The relay is orbitting a binary star system with some extreme conditions as the two stars clash and form new worlds. The Starfleet Corp of Engineers believe the station has probably suffered a technical malfunction and are requesting a ship be sent to bring the station back online.

## Options (1)

1. Dispatch \[battle_binary_leader_1.GetName\].

## Option 1 of 1: Dispatch \[battle_binary_leader_1.GetName\].

Button text key: `STH_galactic_war.108.a`

### Effects

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Trigger event [STH_galactic_war.129](https://www.stnewhorizons.org/ai/events/STH_galactic_war.129.md) after 3 days
  - **Pick a random country:**
    - **Where:**
      - Country flag *"klingon_empire"* is set
    - **Set Closed Borders:**
      - Who: Event Target:United Federation Of Planets
      - Status: **no**
      - +5 Forced
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - **Set Closed Borders:**
      - Who: Event Target:Klingon Empire
      - Status: **no**
      - +5 Forced
  - **Pick a random owned fleet:**
    - **Where:**
      - Is Fleet Idle: **yes**
      - The leader exists
      - Ship class is **Military Ship**
      - Num Ships: more than 1
    - **Weights:**
      - `base = 1`
      - **Modifier:**
        - `factor = 10`
        - Fleet flag *"legend_shenzhou"* is set
    - **The leader:**
      - **Add Timed Trait:**
        - Trait: Repair Mission
        - `days = 360`
      - **Add Timed Trait:**
        - Trait: Committed
        - `days = 360`
      - Set leader flag *"battle_binary_leader_selected"*
    - Set Location: Event Target:Light Of Kahless Spawn

### Triggers events

- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.129.md) (`STH_galactic_war.129`)

### Flags set

`battle_binary_leader_selected`

## Triggered By (1)

Events that fire this event:

- [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) (`STH_galactic_war.127`) - via option 1 "Light the Beacon."

## Triggers (1)

Events this event fires:

- [Battle of the Binary Stars](https://www.stnewhorizons.org/ai/events/STH_galactic_war.129.md) (`STH_galactic_war.129`) - from option 1

## Event Chain

Part of a chain of 31 events linked by triggering. Chain start: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_fix.133`](https://www.stnewhorizons.org/ai/events/STH_fix.133.md)
- depth 1: [Ship of the Dead recovered](https://www.stnewhorizons.org/ai/events/STH_galactic_war.131.md) (`STH_galactic_war.131`)
- depth 2: [`STH_galactic_war.102`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.102.md)
- depth 3: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.126.md) (`STH_galactic_war.126`)
- depth 4: [The Beacon of Kahless](https://www.stnewhorizons.org/ai/events/STH_galactic_war.127.md) (`STH_galactic_war.127`)
- depth 5: [Contact lost with remote relay station](https://www.stnewhorizons.org/ai/events/STH_galactic_war.128.md) (`STH_galactic_war.128`) <- **this event**

## Flags set by this event

`battle_binary_leader_selected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
