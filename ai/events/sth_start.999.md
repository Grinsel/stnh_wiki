# What's new in ST Horizons

- **Type:** Event
- **ID:** `sth_start.999`
- **Listed in:** [Events > sth_start](https://www.stnewhorizons.org/ai/events/groups/sth-start.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.999](https://www.stnewhorizons.org/events.html?namespace=sth_start&selectedEvent=sth_start.999)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_start` (faction: generic, category: misc, 67 events)
- **Title:** What's new in ST Horizons (text key `sth_start.999.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_mainMod1` ([image](https://www.stnewhorizons.org/pictures/mainMod1.webp))
- **Source file:** `STH_start.txt`

## Description

Hello from us all at PDG! The 1st major patch of our 10th Anniversary year, ready to support the new 4.5 release.

We have included our 4.5 base compat changes, including significant changes to pop groups and factions.

We've spent a lot of time looking at AI personalities to make them feel a bit more unique.

Improvements made to the Lembatta Cluster event.

New events taken from the latest on screen episodes.

Many fixes and other changes listed in the patch notes.

As always we will need your help to report balance and bugs as we work through this major change to STNH, We hope you enjoy this ST New Horizon's experience.

All the best from the PDG Team.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - **Any one of:**
    - Galaxy Size: Spherical Galaxy 500+ Star Systems 30+ Empires Random Galaxy A compact circle-shaped galaxy, with randomly positioned stars systems. Suitable for small multiplayer games. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: Elliptical Galaxy 900+ Star Systems 30+ Empires Random Galaxy An elliptical-shaped galaxy, with randomly positioned stars systems. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: 2 Arm Spiral Galaxy 1100+ Star Systems 89+ Empires Random Galaxy A large spiral galaxy with 2 spiral arms and randomly positioned stars systems. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: 4 Arm Spiral Galaxy 1900+ Star Systems 89+ Empires Random Galaxy A huge spiral galaxy with 4 spiral arms and randomly positioned stars systems. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: Ring Galaxy 700+ Star Systems 30+ Empires Random Galaxy A ring-shaped galaxy, with randomly positioned stars systems. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: Huge Ring Galaxy 2000+ Star Systems 89+ Empires Random Galaxy A huge ring-shaped galaxy, with randomly positioned stars systems. Suitable for large multiplayer games. All empires (except the Borg) start with a single planet, randomly positioned each game.
    - Galaxy Size: TNG Milky Way Galaxy 1400+ Star Systems 89+ Empires TNG Scenario Galaxy Play in the Galaxy from the 23rd Century: The TNG era galaxy map scenario. Play the STNH experience from the 23rd Century. Dev Note: If you want to play as the Federation, please pick the United Federation of planets (2300) from the empire selection list and not United Earth.
    - Galaxy Size: TNG Lore Milky Way Galaxy Approx 3K+ Lore Star Systems 95+ Empires TNG Scenario Star Charts Lore-Rich Static Galaxy Play in the Galaxy from the 23rd Century The New Horizons Lore Star Charts Map: The entire 4 Quadrants as shown in the official ST Star Charts inside one epic map. Dev Note: If you want to play as the Federation, please pick the United Federation of planets (2300) from the empire selection list and not United Earth.
- **Then do:**
  - Set country flag *"playing_random"*
  - Trigger event [sth_start.10002](https://www.stnewhorizons.org/ai/events/sth_start.10002.md)
- **If the following is true:**
  - Sth Mirror Maps: **yes**
- **Then do:**
  - Trigger event [sth_start.10002](https://www.stnewhorizons.org/ai/events/sth_start.10002.md)

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_press_begin`

## Triggers (1)

Events this event fires:

- [`sth_start.10002`](https://www.stnewhorizons.org/ai/events/sth_start.10002.md) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [What's new in ST Horizons](https://www.stnewhorizons.org/ai/events/sth_start.999.md) (`sth_start.999`) <- **this event**
- depth 1: [`sth_start.10002`](https://www.stnewhorizons.org/ai/events/sth_start.10002.md)
- depth 2: [`STH_fix.139`](https://www.stnewhorizons.org/ai/events/STH_fix.139.md)
- depth 2: [`sth_start.11`](https://www.stnewhorizons.org/ai/events/sth_start.11.md)
- depth 2: [`sth_start.19`](https://www.stnewhorizons.org/ai/events/sth_start.19.md)

## Flags set by this event

`playing_random`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
