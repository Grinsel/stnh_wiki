# Coup Rumblings

- **Type:** Event
- **ID:** `STH_romulan_flavour.1`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** Coup Rumblings (text key `STH_romulan_flavour.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCapital` ([image](https://www.stnewhorizons.org/pictures/romulanCapital.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

For several months now the Minister of War \[plotLeader.GetName\] has expressed \[plotLeader.GetHerHis\] disdain for \[Root.GetRulerTitle\] \[ruler.GetName\]'s defence policy in increasingly public forums.

Arguing that \[Root.GetSpeciesAdj\] shipyards could support a navy over twice its current size, \[plotLeader.GetName\] has begun agitating for a rapid expansion in defence spending.

\[Root.GetRulerTitle\] \[ruler.GetName\] has so far kept the Minister in place, but \[ruler.GetSheHe\] has grown paranoid to the possibility of a... forced change of leadership.

## Trigger Conditions

The event can only fire if:

- Country flag *"romulan_star_empire"* is set
- The leader exists
- **The leader:**
  - Has Total Skill: fewer than 4
  - **Not:** Has trait **Revered**
- Used Naval Capacity Percent: fewer than 0.3
- **Not:** Country flag *"romulan_coup"* is set
- **For any owned leader where:**
  - **Not:** Is the same as The root scope -> The leader
  - Is Stnh Commander: OR Is Military Leader:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"romulan_coup"* (3600 days)
- **The leader:**
  - Remember this as target *"ruler"*
- **Pick a random owned leader:**
  - **Where:**
    - **Not:** Is the same as The root scope -> The leader
    - Is Stnh Commander: OR Is Military Leader:
  - Remember this as target *"plotLeader"*
  - Set leader flag *"plotLeader"*

## Options (1)

1. Vigilance!

## Option 1 of 1: Vigilance!

Button text key: `STH_romulan_flavour.1.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **25:**
      - **Modifier:**
        - `add = 25`
        - **The leader:**
          - Has Total Skill: more than 4
      - Trigger event [STH_romulan_flavour.2](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2.md) after 14 days (random delay up to 14 days)
    - **25:**
      - Trigger event [STH_romulan_flavour.3](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.3.md) after 14 days (random delay up to 14 days)
    - **25:**
      - Trigger event [STH_romulan_flavour.4](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.4.md) after 14 days (random delay up to 14 days)
    - **25:**
      - Trigger event [STH_romulan_flavour.5](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.5.md) after 14 days (random delay up to 14 days)

### Triggers events

- [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2.md) (`STH_romulan_flavour.2`)
- [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.3.md) (`STH_romulan_flavour.3`)
- [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.4.md) (`STH_romulan_flavour.4`)
- [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.5.md) (`STH_romulan_flavour.5`)

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_decade_pulse_country`

## Triggers (4)

Events this event fires:

- [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2.md) (`STH_romulan_flavour.2`) - from option 1
- [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.3.md) (`STH_romulan_flavour.3`) - from option 1
- [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.4.md) (`STH_romulan_flavour.4`) - from option 1
- [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.5.md) (`STH_romulan_flavour.5`) - from option 1

## Event Chain

Part of a chain of 5 events linked by triggering. Chain start: [Coup Rumblings](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1.md) (`STH_romulan_flavour.1`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Coup Rumblings](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.1.md) (`STH_romulan_flavour.1`) <- **this event**
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.2.md) (`STH_romulan_flavour.2`)
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.3.md) (`STH_romulan_flavour.3`)
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.4.md) (`STH_romulan_flavour.4`)
- depth 1: [The Coup!](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.5.md) (`STH_romulan_flavour.5`)

## Flags set by this event

`plotLeader`, `romulan_coup`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
