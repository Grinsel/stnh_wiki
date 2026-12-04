# Starbase over \[bw_ufp_planet_target_02.GetName\] sabotaged!

- **Type:** Event
- **ID:** `STH_galactic_war.16`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.16](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.16)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Starbase over \[bw_ufp_planet_target_02.GetName\] sabotaged! (text key `STH_galactic_war.16.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_starbase25` ([image](https://www.stnewhorizons.org/pictures/starbase25.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

One of our Starbase facilities over \[bw_ufp_planet_target_02.GetName\] appears to have been sabotaged causing serious impact to our operations in this region.

Evidence left at the scene has been linked to past operations carried out by the Obsidian Order, the secretive branch of Cardassian security.

## Description variant 2 of 2

One of our Starbase facilities over \[bw_ufp_planet_target_02.GetName\] appears to have been sabotaged causing serious impact to our operations in this region.

There is little evidence left at the scene and our internal security agents are unable to identify a lead at this time.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Bw Ufp Planet Target 01
  - Remember this as target *"bw_ufp_planet_target_02"*
- **Randomly choose one of:**
  - **10:**
    - **Modifier:**
      - `factor = 2`
      - Has policy: *"internal_security_2"*
    - **Modifier:**
      - `factor = 5`
      - Has policy: *"internal_security_3"*
    - Set country flag *"cardassians_discovered"*
  - **10:**
    - Set country flag *"cardassians_not_discovered"*

## Options (2)

1. This will not be tolerated.
2. Very concerning.

## Option 1 of 2: This will not be tolerated.

Button text key: `STH_galactic_war.16.a`

### Shows if

The option is only shown if:

- Country flag *"cardassians_discovered"* is set

## Option 2 of 2: Very concerning.

Button text key: `STH_galactic_war.16.b`

### Shows if

The option is only shown if:

- Country flag *"cardassians_discovered"* is set

## Triggered By (2)

Events that fire this event:

- [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md) - via its own effects (not a specific option)
- [Sabotage Operation](https://www.stnewhorizons.org/ai/events/STH_galactic_war.15.md) (`STH_galactic_war.15`) - via option 1 "Excellent work."

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)
- depth 3: [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)
- depth 4: [Starbase over \[bw_ufp_planet_target_02.GetName\] sabotaged!](https://www.stnewhorizons.org/ai/events/STH_galactic_war.16.md) (`STH_galactic_war.16`) <- **this event**

## Flags set by this event

`cardassians_discovered`, `cardassians_not_discovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
