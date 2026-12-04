# Federation War Conference

- **Type:** Event
- **ID:** `STH_galactic_war.12`
- **Listed in:** [Events > STH_galactic_war](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-war.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.12](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_war&selectedEvent=STH_galactic_war.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_galactic_war` (faction: generic, category: war, 103 events)
- **Title:** Federation War Conference (text key `STH_galactic_war.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_obsidianOrder` ([image](https://www.stnewhorizons.org/pictures/obsidianOrder.webp))
- **Source file:** `STH_galactic_war_events.txt`

## Description

Our operatives within the Obsidian Order have identified an oppertunity to strike at a key meeting being held within Federation space, our agents report that they are hosting a war summit with their allies discussing their plans to attack our borders and arm their colonies to use them as staging grounds in a war against the Union.

The Obsidian Order recommeneds commissioning a covert operation to sabotage this conference and disrupt their plans.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"cardassian_federation_border_war_bombing"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: Federation - Cardassian Border Tension.
  - Set Situation Locked: **yes**

## Options (4)

1. Plan a small operation.
2. Plan a medium operation.
3. Plan a large operation.
4. Plan an operation.

## Option 1 of 4: Plan a small operation.

Button text key: `STH_galactic_war.12.a`

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Gain Unity -10, Energy Credits -100
- Trigger event [STH_galactic_war.13](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md) after 10 days (random delay up to 5 days)
- ***Behind the scenes:***
  - Set country flag *"cardassian_federation_border_war_bombing_small"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"cardassian_federation_border_war_bombing_small"*

### Triggers events

- [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)

### Flags set

`cardassian_federation_border_war_bombing_small`

## Option 2 of 4: Plan a medium operation.

Button text key: `STH_galactic_war.12.b`

### Requires

The option can only be picked if:

- Has policy: *"obsidian_espionage_3"* OR Has policy: *"obsidian_espionage_2"*

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Gain Unity -20, Energy Credits -120
- Trigger event [STH_galactic_war.13](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md) after 10 days (random delay up to 5 days)
- ***Behind the scenes:***
  - Set country flag *"cardassian_federation_border_war_bombing_medium"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"cardassian_federation_border_war_bombing_medium"*

### Triggers events

- [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)

### Flags set

`cardassian_federation_border_war_bombing_medium`

## Option 3 of 4: Plan a large operation.

Button text key: `STH_galactic_war.12.c`

### Requires

The option can only be picked if:

- Has policy: *"obsidian_espionage_3"*

### Shows if

The option is only shown if:

- Is player-controlled

### Effects

- Gain Unity -25, Energy Credits -150
- Trigger event [STH_galactic_war.13](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md) after 10 days (random delay up to 5 days)
- ***Behind the scenes:***
  - Set country flag *"cardassian_federation_border_war_bombing_large"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"cardassian_federation_border_war_bombing_large"*

### Triggers events

- [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)

### Flags set

`cardassian_federation_border_war_bombing_large`

## Option 4 of 4: Plan an operation.

Button text key: `STH_galactic_war.12.d`

### Shows if

The option is only shown if:

- Is AI-controlled

### Effects

- Trigger event [STH_galactic_war.13](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md) after 10 days (random delay up to 5 days)
- ***Behind the scenes:***
  - Set country flag *"cardassian_federation_border_war_bombing_medium"*
  - **Pick a random country:**
    - **Where:**
      - Country flag *"united_federation_of_planets"* is set
    - Set country flag *"cardassian_federation_border_war_bombing_medium"*

### Triggers events

- [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md)

### Flags set

`cardassian_federation_border_war_bombing_medium`

## Triggered By (1)

Events that fire this event:

- [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`) - via option 1 "It is time we acted."

## Triggers (1)

Events this event fires:

- [`STH_galactic_war.13`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.13.md) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md); this event is at depth 2.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_galactic_war.10`](https://www.stnewhorizons.org/ai/events/STH_galactic_war.10.md)
- depth 1: [Federation-Cardassian Border Tension](https://www.stnewhorizons.org/ai/events/STH_galactic_war.11.md) (`STH_galactic_war.11`)
- depth 2: [Federation War Conference](https://www.stnewhorizons.org/ai/events/STH_galactic_war.12.md) (`STH_galactic_war.12`) <- **this event**

## Flags set by this event

`cardassian_federation_border_war_bombing`, `cardassian_federation_border_war_bombing_large`, `cardassian_federation_border_war_bombing_medium`, `cardassian_federation_border_war_bombing_small`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
