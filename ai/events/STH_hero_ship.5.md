# NX-01 Enterprise Refit

- **Type:** Event
- **ID:** `STH_hero_ship.5`
- **Listed in:** [Events > STH_hero_ship](https://www.stnewhorizons.org/ai/events/groups/sth-hero-ship.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.5](https://www.stnewhorizons.org/events.html?namespace=STH_hero_ship&selectedEvent=STH_hero_ship.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_hero_ship` (faction: generic, category: misc, 25 events)
- **Title:** NX-01 Enterprise Refit (text key `STH_hero_ship.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_nx01Refit3` ([image](https://www.stnewhorizons.org/pictures/nx01Refit3.webp))
- **Source file:** `STH_hero_ship_events.txt`

## Description

After 3 months in drydock the Enterprise has been equipped with the best systems and technologies the \[Owner.GetName\] can provide. Most of her systems are prototypes that remain unavailable to the rest of the fleet for now.

## Trigger Conditions

The event can only fire if:

- **For any owned fleet where:**
  - Fleet flag *"refit_in_progess"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"nx_refit_yes"*
- Set country flag *"nx_refit_completion_in_progress"* (2 days)
- **Pick a random owned fleet:**
  - **Where:**
    - Fleet flag *"refit_in_progess"* is set
  - **If the following is true:**
    - The leader exists
  - **Then do:**
    - **The leader:**
      - Remember this as target *"enterpriseLeader"*
      - Unassign leader
  - Set Event Locked: **no**
  - Delete Fleet: This
- **Create a new fleet:**
  - **Settings:**
    - Spawn Debris: **no**
    - Is Boss: **no**
  - Name: Enterprise NCC-01
  - **Effect:**
    - Transfer ownership to: The root scope -> The owner
    - Set fleet flag *"flag_ship"*
    - Set fleet flag *"flag_ship_nx"*
    - **If the following is true:**
      - **The owner:**
        - Country flag *"confederacy_of_earth"* is set
    - **Then do:**
      - Rename to **"CSS World Razer NX-01"**
      - **Create a new ship:**
        - Name: CSS World Razer NX-01
        - Graphical Culture: Confederation
        - Design: NX-01 Refit
        - Prefix: **no**
    - **Otherwise:**
      - **Create a new ship:**
        - Name: USS Enterprise NCC-01
        - Graphical Culture: In Federation
        - Design: NX-01 Refit
        - Prefix: **no**
    - **Set Location:**
      - **Target:** root.capital_scope
      - +100 Distance
      - +100 Angle
- **The newly created fleet:**
  - Assign leader: Target "enterpriseLeader"
- **The newly created ship:**
  - Set ship flag *"flag_ship"*
  - Set ship flag *"hero_ship"*
  - Set ship flag *"flag_ship_nx"*
  - Set ship flag *"nx_01"*
  - Set ship flag *"preset_reg"*
  - Set ship flag *"xindi_crisis_survived"*
  - Apply modifier **"Hero Vessel"**
  - Apply modifier **"ENT"**
  - Apply modifier **"NX Enterprise"**
  - Apply modifier **"NX-01 Refit"**
  - Remember this as target *"nx_01"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Give Tech No Error Effect:**
  - MESSAGE: **no**
  - Tech: Columbia Class Refit
- **Give Tech No Error Effect:**
  - MESSAGE: **no**
  - Tech: Long-Range Explorer Advanced Prototype

## Triggered By (2)

Events that fire this event:

- [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md) - via its own effects (not a specific option)
- [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.4.md) (`STH_hero_ship.4`) - via option 1 "Begin the refit."

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_hero_ship.3`](https://www.stnewhorizons.org/ai/events/STH_hero_ship.3.md)
- depth 1: [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.5.md) (`STH_hero_ship.5`) <- **this event**
- depth 1: [NX-01 Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.68.md) (`STH_hero_ship.68`)
- depth 2: [NX-01 Enterprise Refit](https://www.stnewhorizons.org/ai/events/STH_hero_ship.4.md) (`STH_hero_ship.4`)

## Flags set by this event

`flag_ship`, `flag_ship_nx`, `hero_ship`, `nx_01`, `nx_refit_completion_in_progress`, `preset_reg`, `xindi_crisis_survived`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
