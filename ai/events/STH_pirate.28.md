# \[raiding_target_planet.GetName\] Raided!

- **Type:** Event
- **ID:** `STH_pirate.28`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.28](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.28)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** \[raiding_target_planet.GetName\] Raided! (text key `STH_pirate.28.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_pirate_events.txt`

## Description

We were unable to prevent the raiders from pillaging \[raiding_target_planet.GetName\], the Raiders have made off with a great deal of valuable resources and disappeared into warp, leaving chaos and destruction in their wake.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Raiding Target Planet
  - Remember this as target *"raiding_target_planet"*
- **Randomly choose one of:**
  - **25:**
    - Set country flag *"raiding_outcome_1"* (100 days)
  - **25:**
    - Set country flag *"raiding_outcome_2"* (100 days)
  - **25:**
    - Set country flag *"raiding_outcome_3"* (100 days)
  - **25:**
    - Set country flag *"raiding_outcome_4"* (100 days)
  - **25:**
    - Set country flag *"raiding_outcome_5"* (100 days)
- **Random Galaxy Fleet:**
  - **Where:**
    - Fleet flag *"sth_raiding_fleet"* is set
  - Transfer ownership to: Target "raiding country overlord"
  - Set Mia: Mia Return Home
- **Pick a random country:**
  - **Where:**
    - Country flag *"current_raiding_country"* is set
  - Destroy country: yes

## Options (5)

1. We have been raided.
2. This is a disaster.
3. This is an outrage.
4. How dare they!
5. We must not let this happen again.

## Option 1 of 5: We have been raided.

Button text key: `STH_pirate.28.a`

### Shows if

The option is only shown if:

- Country flag *"raiding_outcome_1"* is set

### Effects

- Gain Latinum -300, Energy Credits -2500, Luxuries -200, Alloys -5500, Minerals -6500, Deuterium -50
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"raiding_country_overlord"* is set
    - Set country flag *"raiding_outcome_1"* (30 days)
    - Trigger event [STH_pirate.29](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) after 2 days
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Raiding Target Planet
  - **The planet:**
    - Remove planet flag *"raiding_target_planet"*

### Triggers events

- [Raid Successful](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) (`STH_pirate.29`)

### Flags set

`raiding_outcome_1`

## Option 2 of 5: This is a disaster.

Button text key: `STH_pirate.28.b`

### Shows if

The option is only shown if:

- Country flag *"raiding_outcome_2"* is set

### Effects

- Gain Latinum -300, Energy Credits -3750, Luxuries -100, Alloys -5500, Minerals -4500, Deuterium -50, Food -1000, Kemocite -275
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"raiding_country_overlord"* is set
    - Set country flag *"raiding_outcome_2"* (30 days)
    - Trigger event [STH_pirate.29](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) after 2 days
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Raiding Target Planet
  - **The planet:**
    - Remove planet flag *"raiding_target_planet"*

### Triggers events

- [Raid Successful](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) (`STH_pirate.29`)

### Flags set

`raiding_outcome_2`

## Option 3 of 5: This is an outrage.

Button text key: `STH_pirate.28.c`

### Shows if

The option is only shown if:

- Country flag *"raiding_outcome_3"* is set

### Effects

- Gain Latinum -300, Energy Credits -3750, Luxuries -100, Alloys -5500, Minerals -4500, Deuterium -50, Food -1000, Kemocite -275
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"raiding_country_overlord"* is set
    - Set country flag *"raiding_outcome_3"* (30 days)
    - Trigger event [STH_pirate.29](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) after 2 days
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Raiding Target Planet
  - **The planet:**
    - Remove planet flag *"raiding_target_planet"*

### Triggers events

- [Raid Successful](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) (`STH_pirate.29`)

### Flags set

`raiding_outcome_3`

## Option 4 of 5: How dare they!

Button text key: `STH_pirate.28.d`

### Shows if

The option is only shown if:

- Country flag *"raiding_outcome_4"* is set

### Effects

- Gain Latinum -300, Energy Credits -500, Luxuries -100, Alloys -6000, Minerals -4500, Deuterium -100, Food -600, Topaline -275
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"raiding_country_overlord"* is set
    - Set country flag *"raiding_outcome_4"* (30 days)
    - Trigger event [STH_pirate.29](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) after 2 days
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Raiding Target Planet
  - **The planet:**
    - Remove planet flag *"raiding_target_planet"*

### Triggers events

- [Raid Successful](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) (`STH_pirate.29`)

### Flags set

`raiding_outcome_4`

## Option 5 of 5: We must not let this happen again.

Button text key: `STH_pirate.28.e`

### Shows if

The option is only shown if:

- Country flag *"raiding_outcome_5"* is set

### Effects

- Gain Latinum -300, Energy Credits -5000, Alloys -4000, Minerals -5000, Deuterium -50, Food -5000, Kemocite -50, Cordrazine -50
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"raiding_country_overlord"* is set
    - Set country flag *"raiding_outcome_5"* (30 days)
    - Trigger event [STH_pirate.29](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) after 2 days
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Raiding Target Planet
  - **The planet:**
    - Remove planet flag *"raiding_target_planet"*

### Triggers events

- [Raid Successful](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) (`STH_pirate.29`)

### Flags set

`raiding_outcome_5`

## Triggers (1)

Events this event fires:

- [Raid Successful](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) (`STH_pirate.29`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [\[raiding_target_planet.GetName\] Raided!](https://www.stnewhorizons.org/ai/events/STH_pirate.28.md) (`STH_pirate.28`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[raiding_target_planet.GetName\] Raided!](https://www.stnewhorizons.org/ai/events/STH_pirate.28.md) (`STH_pirate.28`) <- **this event**
- depth 1: [Raid Successful](https://www.stnewhorizons.org/ai/events/STH_pirate.29.md) (`STH_pirate.29`)

## Flags set by this event

`raiding_outcome_1`, `raiding_outcome_2`, `raiding_outcome_3`, `raiding_outcome_4`, `raiding_outcome_5`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
