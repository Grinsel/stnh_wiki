# A New Era

- **Type:** Event
- **ID:** `sthera.14`
- **Listed in:** [Events > sthera](https://www.stnewhorizons.org/ai/events/groups/sthera.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sthera&selectedEvent=sthera.14](https://www.stnewhorizons.org/events.html?namespace=sthera&selectedEvent=sthera.14)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sthera` (faction: generic, category: misc, 13 events)
- **Title:** A New Era (text key `sthera.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root.capital_scope`
- **Picture:** `sth_GFX_evt_genericTMPEra` ([image](https://www.stnewhorizons.org/pictures/genericTMPEra.webp))
- **Source file:** `STH_era.txt`

## Description

Teraquads of data from millions of cubic lightyears of deep space exploration reports and border skirmishes have been poured over by experts at the Naval Design Academy on \[Root.Capital.GetName\].

This data - coupled with optimisations from the latest propulsion and defensive technology - has resulted in a wave of new designs fit to face the galaxy and promote the \[Root.GetName\]'s interests.

The unarmed test platform for these new designs - the warship \[newShip.GetName\] - is now released for refit, alongside her commanding officer Captain \[newOfficer.GetName\].

## Trigger Conditions

The event can only fire if:

- Country flag *"generic_tos"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"generic_tos"*
- Set country flag *"generic_tmp"*
- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - +1 Skill
  - **Traits:**
- **The newly created leader:**
  - Remember this as target *"newOfficer"*
- **The capital planet:**
  - Remember this as target *"capital"*
- Remember this as target *"owner_country"*
- **Create a new fleet:**
  - **Effect:**
    - Transfer ownership to: The root scope
    - **Create a new ship:**
      - Name:
      - Random Existing Design: Science Ship
      - Graphical Culture: Root
      - Prefix: **no**
    - **The newly created ship:**
      - Apply modifier **"TMP"** for -1 days
      - Remember this as target *"newShip"*
    - Assign leader: last_created_leader
    - Set Location: Root.Capital Scope

## Options (1)

1. Captain \[newOfficer.GetName\] takes command of the \[newShip.GetName\].

## Option 1 of 1: Captain \[newOfficer.GetName\] takes command of the \[newShip.GetName\].

Button text key: `sthera.14.a`

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - Is player-controlled
  - **Then do:**
    - Add Research Option: Battleship Blueprints
    - **Add Tech Progress:**
      - Tech: Battleship Blueprints
      - +0.1 Progress
  - **Otherwise:**
    - **Give Technology:**
      - Tech: Battleship Blueprints
      - Message: **no**

## Triggered By (1)

Events that fire this event:

- [`sth_pulse.5`](https://www.stnewhorizons.org/ai/events/sth_pulse.5.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_pulse.5`](https://www.stnewhorizons.org/ai/events/sth_pulse.5.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.5`](https://www.stnewhorizons.org/ai/events/sth_pulse.5.md)
- depth 1: [A Bold New Era](https://www.stnewhorizons.org/ai/events/sthera.1.md) (`sthera.1`)
- depth 1: [A New Era](https://www.stnewhorizons.org/ai/events/sthera.13.md) (`sthera.13`)
- depth 1: [A New Era](https://www.stnewhorizons.org/ai/events/sthera.14.md) (`sthera.14`) <- **this event**
- depth 1: [A New Era](https://www.stnewhorizons.org/ai/events/sthera.15.md) (`sthera.15`)
- depth 1: [The Geometry of Change](https://www.stnewhorizons.org/ai/events/sthera.17.md) (`sthera.17`)
- depth 1: [The Geometry of Change](https://www.stnewhorizons.org/ai/events/sthera.18.md) (`sthera.18`)
- depth 1: [The Geometry of Change](https://www.stnewhorizons.org/ai/events/sthera.19.md) (`sthera.19`)
- depth 1: [A Bold New Era](https://www.stnewhorizons.org/ai/events/sthera.2.md) (`sthera.2`)
- depth 1: [A Bold New Era](https://www.stnewhorizons.org/ai/events/sthera.3.md) (`sthera.3`)

## Flags set by this event

`generic_tmp`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
