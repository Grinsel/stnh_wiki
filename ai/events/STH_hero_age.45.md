# Lt Ortegas

- **Type:** Event
- **ID:** `STH_hero_age.45`
- **Listed in:** [Events > STH_hero_age](https://www.stnewhorizons.org/ai/events/groups/sth-hero-age.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.45](https://www.stnewhorizons.org/events.html?namespace=STH_hero_age&selectedEvent=STH_hero_age.45)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_age` (faction: generic, category: misc, 38 events)
- **Title:** Lt Ortegas (text key `STH_hero_age.45.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_enterprise_snw` ([image](https://www.stnewhorizons.org/pictures/enterprise_snw.webp))
- **Source file:** `STH_hero_leader_age_mechanics.txt`

## Description

Having served with distinction during the expedition alongside their commanding officer \[From.GetName\], Lt Ortegas has excelled in her duties and has been recommended for a promotion form \[From.GetName\] and a command of their own on her return to Earth.

## Trigger Conditions

The event can only fire if:

- Years passed: more than 108
- Years passed: fewer than 130
- Is United Or UFP Earth: **yes**
- **Not:** Country flag *"enterprise_leader_cooldown"* is set
- **For any owned leader where:**
  - Leader flag *"christopherPike"* is set OR Leader flag *"una_chin_riley"* is set OR Leader flag *"april"* is set
  - Has trait **On an Expedition**
  - Has Total Skill: at least 3

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"enterprise_leader_cooldown"* (90 days)

## Options (2)

1. A good idea.
2. Ask Ortegas to remain on the ship.

## Option 1 of 2: A good idea.

Button text key: `STH_hero_age.45.a`

### Effects

- Small Fixed Unity Cost: **yes**
- **Create a new leader:**
  - Class: Commander
  - Species: Event Target:HumanSpecies
  - Name: Erica Ortegas
  - Gender: Female
  - +23 Set Age
  - +2 Skill
  - Randomize Traits: **no**
  - Custom Description: During her time at Starfleet Academy, Ortegas would brag that she was going to be the best pilot ever to graduate the academy. She would later demonstrate this by inventing her own maneuvers, such as evasive pattern 'Ortegas Gamma Three'.
  - **Traits:**
    - Trait: Squadron Leader
    - Trait: Carefree
    - Trait: Gale-Speed
  - **Effect:**
    - Recruitable: **yes**
    - Set leader flag *"fixPortrait"*
    - Set leader flag *"ericaOrtegas"*
    - Change Leader Portrait: Erika Ortegas
    - Hero Recruit Message: **yes**
    - Change Background Job: Starfleet Pilot
    - **Change Leader Birthday:**
      - BIRTHDAY: 2233

### Flags set

`ericaOrtegas`, `fixPortrait`

## Option 2 of 2: Ask Ortegas to remain on the ship.

Button text key: `STH_hero_age.45.b`

### Effects

- **The source:**
  - +150 Add Experience

## Triggered By (1)

Events that fire this event:

- [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 25 events linked by triggering. Chain start: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_expedition_4.425`](https://www.stnewhorizons.org/ai/events/STH_expedition_4.425.md)
- depth 1: [Lt Ortegas](https://www.stnewhorizons.org/ai/events/STH_hero_age.45.md) (`STH_hero_age.45`) <- **this event**

## Flags set by this event

`enterprise_leader_cooldown`, `ericaOrtegas`, `fixPortrait`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
