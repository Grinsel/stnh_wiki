# Alien ship found

- **Type:** Event
- **ID:** `STH_undine_story.51`
- **Listed in:** [Events > STH_undine_story](https://www.stnewhorizons.org/ai/events/groups/sth-undine-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.51](https://www.stnewhorizons.org/events.html?namespace=STH_undine_story&selectedEvent=STH_undine_story.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_undine_story` (faction: species_8472, category: story, 66 events)
- **Title:** Alien ship found (text key `STH_undine_story.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_fluidicRift` ([image](https://www.stnewhorizons.org/pictures/fluidic_rift.webp))
- **Source file:** `STH_undine_story_events.txt`

## Description

The Bioship sent to investigate the rift has come back with a number of concerning findings. A strange rift has been found that must be investigated, it appears to link to another dimension and was forced open from the other side.

More concerning is that the invaders ship was found not far from the rift, heavily damaged with all the crew deceased. The aliens on board the ship are unlike anything we have seen before, a strange mix of organic and metalic compounds - a true heresy to organic superiority!

The rift remains open and available for exploration.

## Trigger Conditions

The event can only fire if:

- Country flag *"undine_vanguard"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set global flag *"fluidic_rift_formed"*
- Set country flag *"rift_event_spawn"* (10 days)
- Add Seen Bypass Type: Fluidic Rift
- Set country flag *"first_fluidic_rift"*
- **Pick a random system:**
  - **Where:**
    - **Not:** Star flag *"fluidic_space_home"* is set
    - Star flag *"fluidic_breach_1"* is set
  - Remember this globally as target *"fluidic_breach_system"*
- **Pick a random country:**
  - **Where:**
    - Country flag *"the_borg_collective"* is set
  - Add Seen Bypass Type: Fluidic Rift
  - Remember this as target *"borg_country"*
- **Pick a random system:**
  - **Where:**
    - Is owned by Target "borg country"
    - **Not:** Star flag *"borg_homeworld"* is set
  - Remember this globally as target *"borg_breach_1"*
  - Set star flag *"borg_breach_1_system"*
- **Target "fluidic breach system":**
  - Set star flag *"fluidic_rift_system_1"*
  - **Spawn Megastructure:**
    - Name: Central Fluidic Gateway
    - Type: Fluidic Rift Generator
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_undine_home"*
- **Target "borg breach 1":**
  - **Spawn Megastructure:**
    - Name: Borg Space Fluidic Rift
    - Type: Fluidic Rift Gateway
    - Random Pos: **yes**
    - +360 Orbit Angle
    - **Init Effect:**
      - Set Megastructure Flag: Fluidic Rift
      - *@root = true*
      - Set Megastructure Flag: Rift Event Spawn
      - Remember this as target *"fluidic_rift_borg"*

## Options (1)

1. This is alarming.

## Option 1 of 1: This is alarming.

Button text key: `STH_undine_story.51.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_undine_story.52](https://www.stnewhorizons.org/ai/events/STH_undine_story.52.md) after 400 days (random delay up to 7 days)

### Triggers events

- [Fluidic Rifts](https://www.stnewhorizons.org/ai/events/STH_undine_story.52.md) (`STH_undine_story.52`)

## Triggers (1)

Events this event fires:

- [Fluidic Rifts](https://www.stnewhorizons.org/ai/events/STH_undine_story.52.md) (`STH_undine_story.52`) - from option 1

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Alien ship found](https://www.stnewhorizons.org/ai/events/STH_undine_story.51.md) (`STH_undine_story.51`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Alien ship found](https://www.stnewhorizons.org/ai/events/STH_undine_story.51.md) (`STH_undine_story.51`) <- **this event**
- depth 1: [Fluidic Rifts](https://www.stnewhorizons.org/ai/events/STH_undine_story.52.md) (`STH_undine_story.52`)

## Flags set by this event

`borg_breach_1_system`, `first_fluidic_rift`, `fluidic_rift`, `fluidic_rift_formed`, `fluidic_rift_system_1`, `rift_event_spawn`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
