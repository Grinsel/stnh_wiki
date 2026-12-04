# Obsidian Order Investigation

- **Type:** Event
- **ID:** `STH_cardassian_flavour.14`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.14](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.14)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** Obsidian Order Investigation (text key `STH_cardassian_flavour.14.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_galorCruiser` ([image](https://www.stnewhorizons.org/pictures/galorCruiser.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

The chime comes over the intercom and Gul \[Root.GetLeaderName\] is called to the bridge. The crew stand looking uneasy, as the Executive Officer begins to report:

'Sir, we have received a transmission on an Obsidian Order channel.'

'And?' the Gul asks.

'Sir, there are orders for you attend an investigation into your conduct.'

A snarl overcomes the face of the Gul as \[officer.GetSheHe\] notices an incoming shuttle alert on the communications console. The Executive Officer motions to two a pair of Glins who unholster their weapons.

'Please Sir, this way' one says, as Gul \[Root.GetLeaderName\] is led to the turbolift at disruptor-point.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"cardassian_union"* is set
- The leader exists
- **The leader:**
  - Has Total Skill: fewer than 3
  - **Not:** Leader flag *"obsidianOrderInvestigated"* is set
- Is In Combat: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*
  - Set leader flag *"obsidianOrderInvestigated"*

## Options (1)

1. This is preposterous!

## Option 1 of 1: This is preposterous!

Button text key: `STH_cardassian_flavour.14.a`

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **60:**
      - Trigger event [STH_cardassian_flavour.15](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.15.md) after 1 days
    - **40:**
      - Trigger event [STH_cardassian_flavour.16](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.16.md) after 1 days

### Triggers events

- [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.15.md) (`STH_cardassian_flavour.15`)
- [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.16.md) (`STH_cardassian_flavour.16`)

## Triggered By (2)

Events that fire this event:

- [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.12.md) (`STH_cardassian_flavour.12`) - via option 1 "Acknowledged."
- [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.13.md) (`STH_cardassian_flavour.13`) - via option 1 "There is no other choice."

## Triggers (2)

Events this event fires:

- [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.15.md) (`STH_cardassian_flavour.15`) - from option 1
- [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.16.md) (`STH_cardassian_flavour.16`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) (`STH_cardassian_flavour.11`); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) (`STH_cardassian_flavour.11`)
- depth 1: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.12.md) (`STH_cardassian_flavour.12`)
- depth 1: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.13.md) (`STH_cardassian_flavour.13`)
- depth 1: [`STH_cardassian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.10.md)
- depth 2: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.14.md) (`STH_cardassian_flavour.14`) <- **this event**
- depth 3: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.15.md) (`STH_cardassian_flavour.15`)
- depth 3: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.16.md) (`STH_cardassian_flavour.16`)

## Flags set by this event

`obsidianOrderInvestigated`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
