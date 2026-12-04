# Tal Shiar Investigation

- **Type:** Event
- **ID:** `STH_romulan_flavour.11`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.11](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.11)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** Tal Shiar Investigation (text key `STH_romulan_flavour.11.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_romulanTNGEra` ([image](https://www.stnewhorizons.org/pictures/romulanTNGEra.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

The chime comes over the intercom and Captain \[Root.GetLeaderName\] is called to the bridge. The crew stand looking uneasy, as the Executive Officer begins to report:

'Sir, we have received a transmission on an Tal Shiar channel.'

'And?' the Captain asks.

'Sir, there are orders for you attend an investigation into your conduct.'

A snarl overcomes the face of the Captain as \[officer.GetSheHe\] notices an incoming shuttle alert on the communications console. The Executive Officer motions to two a pair of Centurions who unholster their weapons.

'Please Sir, this way' one says, as Captain \[Root.GetLeaderName\] is led to the turbolift at disruptor-point.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"romulan_star_empire"* is set
- The leader exists
- **The leader:**
  - Has Total Skill: fewer than 3
  - **Not:** Leader flag *"talShiarOrderInvestigated"* is set
- Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*
  - Set leader flag *"talShiarOrderInvestigated"*

## Options (1)

1. This is preposterous!

## Option 1 of 1: This is preposterous!

Button text key: `STH_romulan_flavour.11.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **80:**
      - Trigger event [STH_romulan_flavour.12](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.12.md) after 1 days
    - **20:**
      - Trigger event [STH_romulan_flavour.13](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.13.md) after 1 days

### Triggers events

- [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.12.md) (`STH_romulan_flavour.12`)
- [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.13.md) (`STH_romulan_flavour.13`)

## Triggered By (1)

Events that fire this event:

- [`STH_romulan_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.10.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.12.md) (`STH_romulan_flavour.12`) - from option 1
- [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.13.md) (`STH_romulan_flavour.13`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_romulan_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.10.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.10.md)
- depth 1: [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.11.md) (`STH_romulan_flavour.11`) <- **this event**
- depth 1: [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.14.md) (`STH_romulan_flavour.14`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.12.md) (`STH_romulan_flavour.12`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.13.md) (`STH_romulan_flavour.13`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.15.md) (`STH_romulan_flavour.15`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.16.md) (`STH_romulan_flavour.16`)

## Flags set by this event

`talShiarOrderInvestigated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
