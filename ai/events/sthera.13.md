# A New Era

- **Type:** Event
- **ID:** `sthera.13`
- **Listed in:** [Events > sthera](https://www.stnewhorizons.org/ai/events/groups/sthera.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sthera&selectedEvent=sthera.13](https://www.stnewhorizons.org/events.html?namespace=sthera&selectedEvent=sthera.13)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sthera` (faction: generic, category: misc, 13 events)
- **Title:** A New Era (text key `sthera.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root.capital_scope`
- **Picture:** `sth_GFX_evt_genericTOSEra` ([image](https://www.stnewhorizons.org/pictures/genericTOSEra.webp))
- **Source file:** `STH_era.txt`

## Description

Working tirelessly on \[Root.Capital.GetName\]'s orbital spacedock, a quiet revolution in warship design has taken place. For nearly five years the scientist \[newOfficer.GetName\] of the Naval Design Academy has led a team of experts in the fields of warp theory and metallurgy, all striving to provide \[Root.Capital.GetName\] with a new generation of vessels fit to defend the \[Root.GetName\]'s interests across the quadrant.

## Trigger Conditions

The event can only fire if:

- Country flag *"generic_ent"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"generic_ent"*
- Set country flag *"generic_tos"*
- **Create a new leader:**
  - Class: Scientist
  - Species: Owner Species
  - Name:
  - +2 Skill
  - **Traits:**
    - Trait: Expertise: Materials
- **The newly created leader:**
  - Remember this as target *"newOfficer"*

## Options (1)

1. Scientist \[newOfficer.GetName\] reports for duty.

## Option 1 of 1: Scientist \[newOfficer.GetName\] reports for duty.

Button text key: `sthera.13.a`

### Effects

- **If the following is true:**
  - Is player-controlled
- **Then do:**
  - Add Research Option: Battlecruiser Blueprints
  - **Add Tech Progress:**
    - Tech: Battlecruiser Blueprints
    - +0.1 Progress
- **If the following is true:**
  - Is AI-controlled
- **Then do:**
  - **Give Technology:**
    - Tech: Battlecruiser Blueprints
    - Message: **no**

## Triggered By (1)

Events that fire this event:

- [`sth_pulse.5`](https://www.stnewhorizons.org/ai/events/sth_pulse.5.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [`sth_pulse.5`](https://www.stnewhorizons.org/ai/events/sth_pulse.5.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`sth_pulse.5`](https://www.stnewhorizons.org/ai/events/sth_pulse.5.md)
- depth 1: [A Bold New Era](https://www.stnewhorizons.org/ai/events/sthera.1.md) (`sthera.1`)
- depth 1: [A New Era](https://www.stnewhorizons.org/ai/events/sthera.13.md) (`sthera.13`) <- **this event**
- depth 1: [A New Era](https://www.stnewhorizons.org/ai/events/sthera.14.md) (`sthera.14`)
- depth 1: [A New Era](https://www.stnewhorizons.org/ai/events/sthera.15.md) (`sthera.15`)
- depth 1: [The Geometry of Change](https://www.stnewhorizons.org/ai/events/sthera.17.md) (`sthera.17`)
- depth 1: [The Geometry of Change](https://www.stnewhorizons.org/ai/events/sthera.18.md) (`sthera.18`)
- depth 1: [The Geometry of Change](https://www.stnewhorizons.org/ai/events/sthera.19.md) (`sthera.19`)
- depth 1: [A Bold New Era](https://www.stnewhorizons.org/ai/events/sthera.2.md) (`sthera.2`)
- depth 1: [A Bold New Era](https://www.stnewhorizons.org/ai/events/sthera.3.md) (`sthera.3`)

## Flags set by this event

`generic_tos`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
