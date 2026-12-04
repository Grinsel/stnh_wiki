# Message from Starfleet

- **Type:** Event
- **ID:** `STH_hero_mechanics.161`
- **Listed in:** [Events > STH_hero_mechanics](https://www.stnewhorizons.org/ai/events/groups/sth-hero-mechanics.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.161](https://www.stnewhorizons.org/events.html?namespace=STH_hero_mechanics&selectedEvent=STH_hero_mechanics.161)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_mechanics` (faction: generic, category: misc, 60 events)
- **Title:** Message from Starfleet (text key `STH_hero_mechanics.161.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_federationFlag` ([image](https://www.stnewhorizons.org/pictures/federationFlag.webp))
- **Source file:** `STH_hero_mechanics.txt`

## Description

The Starfleet investigation into the recent attacks indicates that the Bajoran sect we suspected of the attacks is not responsible and is in no fit condition to have attacked anyone. Despite our inquiries, the Starfleet Captain claims they were unable to record the location of this cell, either that or they are unwilling to share. The likelihood of this being an internal job seems unlikely, but the Obsidian Order stands ready to investigate.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - Has Carrier Flag: Bajoran Rebels Target
  - Remember this as target *"bajoran_rebels_target"*

## Options (2)

1. Starfleet cover up no doubt.
2. Instruct the Order to deal with it.

## Option 1 of 2: Starfleet cover up no doubt.

Button text key: `STH_hero_mechanics.161.a`

### Effects

- Medium Fixed Influence Cost: **yes**
- **Target "united federation of planets":**
  - Set country flag *"hero_mission_ro_laren_suspicious"*
  - Trigger event [STH_hero_mechanics.162](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) after 2 days

### Triggers events

- [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`)

### Flags set

`hero_mission_ro_laren_suspicious`

## Option 2 of 2: Instruct the Order to deal with it.

Button text key: `STH_hero_mechanics.161.b`

### Effects

- Huge Fixed Influence Cost: **yes**
- **Target "united federation of planets":**
  - Set country flag *"hero_mission_ro_laren_accept"*
  - Trigger event [STH_hero_mechanics.162](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) after 2 days

### Triggers events

- [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`)

### Flags set

`hero_mission_ro_laren_accept`

## Triggered By (1)

Events that fire this event:

- [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`) - via option 2 "Relay the findings to Cardassia."

## Triggers (1)

Events this event fires:

- [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`) - from option 1, option 2

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Contact made with Bajorans](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.157.md) (`STH_hero_mechanics.157`)
- depth 1: [Dead End...](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.158.md) (`STH_hero_mechanics.158`)
- depth 1: [Meeting with Orta](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.160.md) (`STH_hero_mechanics.160`)
- depth 2: [Message from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.161.md) (`STH_hero_mechanics.161`) <- **this event**
- depth 2: [Report from Starfleet](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.164.md) (`STH_hero_mechanics.164`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.162.md) (`STH_hero_mechanics.162`)
- depth 3: [Response from Cardassia](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.165.md) (`STH_hero_mechanics.165`)
- depth 4: [The Future of Ensign Ro](https://www.stnewhorizons.org/ai/events/STH_hero_mechanics.163.md) (`STH_hero_mechanics.163`)

## Flags set by this event

`hero_mission_ro_laren_accept`, `hero_mission_ro_laren_suspicious`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
