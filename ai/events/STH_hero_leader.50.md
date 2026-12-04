# Death of noted Scientist Richard Daystrom

- **Type:** Event
- **ID:** `STH_hero_leader.50`
- **Listed in:** [Events > STH_hero_leader](https://www.stnewhorizons.org/ai/events/groups/sth-hero-leader.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.50](https://www.stnewhorizons.org/events.html?namespace=STH_hero_leader&selectedEvent=STH_hero_leader.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_leader` (faction: generic, category: misc, 42 events)
- **Title:** Death of noted Scientist Richard Daystrom (text key `STH_hero_leader.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_daystrom` ([image](https://www.stnewhorizons.org/pictures/daystrom.webp))
- **Source file:** `STH_hero_leader_events.txt`

## Description

The death of noted Federation scientist Richard Daystrom has left a noticeable hole in the scientific community.

A sizeable group of scientists have expressed a wish to set up a new scientific research institute named in honour of Dr Daystrom, it will become the leading light in scientific research and a place for the very best minds in Starfleet and the civilian sector to come together to produce the finest research for the federation.

## Trigger Conditions

The event can only fire if:

- **FROM:**
  - Has Total Skill: at least 5
  - Leader flag *"daystrom"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- *Log: "STH_hero_leader.50 - Daystrom"*

## Options (2)

1. A fine idea.
2. We have no need of this.

## Option 1 of 2: A fine idea.

Button text key: `STH_hero_leader.50.a`

**Tooltip:** *Selecting this option will unlock a new decision on \[Root.capital_scope.GetName\], which will create the Daystrom Institute deposit.* (key `STH_hero_leader.50.a.tooltip`)

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 250

### Effects

- Gain Unity -250
- Set country flag *"can_build_daystrom"*
- **Pick a random owned planet:**
  - **Where:**
    - Is the capital world
  - **The planet:**
    - Set Carrier Flag: Can Build Daystrom

### Flags set

`can_build_daystrom`

## Option 2 of 2: We have no need of this.

Button text key: `STH_hero_leader.50.b`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_leader_death`
- `on_leader_fired`

## Flags set by this event

`can_build_daystrom`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
