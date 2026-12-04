# Embassy Bombing

- **Type:** Event
- **ID:** `STH_galactic_war.17`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.17](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.17)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Embassy Bombing (text key `STH_galactic_war.17.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_earthEmbassyBomb1` ([image](https://www.stnewhorizons.org/pictures/earthEmbassyBomb1.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

There has been a devastating attack on our Embassy on \[cardassian_federation_border_war_bombing_planet.GetName\] a bomb detonated in one of the side conference rooms and whilst the casualties reports are still coming in, they are expected to be high.

Starfleet Security are continuing to investigate the brutal attack however they have identified several key pieces of evidence that would suggest the attack was orchestrated by Obsidian Order on behalf of the Cardassian Union.

## Description variant 2 of 2

There has been a devastating attack on our Embassy on \[cardassian_federation_border_war_bombing_planet.GetName\] a bomb detonated in one of the side conference rooms and whilst the casualties reports are still coming in, they are expected to be high.

Starfleet Security are continuing to investigate the brutal attack but so far they are struggling to find any evidence to point them towards any culprit.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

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
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Cardassian Federation Border War Bombing Planet
  - +0.25 Add Planet Devastation

## Options (2)

1. Condem the attack.
2. Condem the attack.

## Option 1 of 2: Condem the attack.

Button text key: `STH_galactic_war.17.a`

### Shows if

The option is only shown if:

- Country flag *"cardassians_discovered"* is set

### Effects

- Apply opinion modifier *"opinion_took_station"* towards Target "cardassian union"
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Trigger event [STH_galactic_war.18](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) after 10 days

### Triggers events

- [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) (`STH_galactic_war.18`)

## Option 2 of 2: Condem the attack.

Button text key: `STH_galactic_war.17.b`

### Shows if

The option is only shown if:

- Country flag *"cardassians_not_discovered"* is set

### Effects

- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"cardassian_union"* is set
    - Trigger event [STH_galactic_war.18](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) after 10 days

### Triggers events

- [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) (`STH_galactic_war.18`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **Random Situation:**
  - **Where:**
    - Is Situation Type: Federation - Cardassian Border Tension.
  - Set Situation Locked: **no**

## Triggered By (1)

Events that fire this event:

- [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`) - via option 2 "Proceed with the plans."

## Triggers (1)

Events this event fires:

- [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.18.md) (`STH_galactic_war.18`) - from option 1, option 2

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`)
- depth 3: [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)
- depth 4: [Federation-\[cardassian_federation_border_war_neighbour.GetName\] Peace Summit](https://www.stnewhorizons.org/ai/events/STH_galactic_war.14.md) (`STH_galactic_war.14`)
- depth 5: [Embassy Bombing](https://www.stnewhorizons.org/ai/events/STH_galactic_war.17.md) (`STH_galactic_war.17`) <- **this event**

## Flags set by this event

`cardassians_discovered`, `cardassians_not_discovered`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
