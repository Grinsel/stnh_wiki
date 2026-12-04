# Terrorist Attack on \[bajoran_rebels_target.GetName\]

- **Type:** Event
- **ID:** `STH_hero_mechanics.150`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.150](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.150)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Terrorist Attack on \[bajoran_rebels_target.GetName\] (text key `STH_hero_mechanics.150.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_burning_settlement` ([image](https://www.stnewhorizons.org/pictures/burning_settlement.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

Our colony on \[bajoran_rebels_target.GetName\] has been attacked, reports from our local Obsidian Order operatives suggest that it was orchestrated by a Bajoran cell, not yet ready to move on from the past.

What is more concerning it appears they used Federation technology to carry out this attack!

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 215
    - Years passed: fewer than 220
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 65
    - Years passed: fewer than 75
- Country flag *"cardassian_union"* is set
- Country flag *"cardassian_bajoran_occupation_finished"* is set OR Global flag *"STH_canon_mode_on"* is set
- Target "united federation of planets" exists
- **Not:** Is at war with Target "united federation of planets"

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned planet:**
  - **Where:**
    - Is a colony
    - Is not the capital
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 1000`
      - **The planet:**
        - Has Carrier Flag: Ufp Card Border War Planet
  - **The planet:**
    - Set Carrier Flag: Bajoran Rebels Target
  - Remember this as target *"bajoran_rebels_target"*
  - +30 Add Planet Devastation
  - Apply modifier **"This Planet Burns"** for 5 months
- **Target "united federation of planets":**
  - Trigger event [STH_hero_mechanics.151](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.151.md)

## Options (2)

1. Tell the Federation to keep their pets in line.
2. This is an internal matter.

## Option 1 of 2: Tell the Federation to keep their pets in line.

Button text key: `STH_hero_mechanics.150.a`

### Effects

- **Target "united federation of planets":**
  - Trigger event [STH_hero_mechanics.152](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.152.md) after 4 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- Base priority: 2
- **More likely (x100)** if Global flag *"STH_canon_mode_on"* is set

### Triggers events

- [Incoming Message from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.152.md) (`STH_hero_mechanics.152`)

## Option 2 of 2: This is an internal matter.

Button text key: `STH_hero_mechanics.150.b`

### Effects

- Huge Fixed Unity Reward: **yes**
- Apply opinion modifier *"opinion_insult"* towards Target "bajoran republic"
- Apply opinion modifier *"opinion_took_in_rebels"* towards Target "united federation of planets"
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: Event Target:United Federation Of Planets
  - `days = 360`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Triggers (2)

Events this event fires:

- [Cardassian planet attacked](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.151.md) (`STH_hero_mechanics.151`) - from the event's own effects (not a specific option)
- [Incoming Message from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.152.md) (`STH_hero_mechanics.152`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Terrorist Attack on \[bajoran_rebels_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.150.md) (`STH_hero_mechanics.150`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Terrorist Attack on \[bajoran_rebels_target.GetName\]](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.150.md) (`STH_hero_mechanics.150`) <- **this event**
- depth 1: [Cardassian planet attacked](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.151.md) (`STH_hero_mechanics.151`)
- depth 1: [Incoming Message from Cardassia Prime](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.152.md) (`STH_hero_mechanics.152`)
- depth 2: [Federation refuse our Request](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.153.md) (`STH_hero_mechanics.153`)
- depth 2: [Federation condemns the Bajoran Republic](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.154.md) (`STH_hero_mechanics.154`)
- depth 2: [Federations wishes to investigate](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.155.md) (`STH_hero_mechanics.155`)
- depth 2: [Ro Laren](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.156.md) (`STH_hero_mechanics.156`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
