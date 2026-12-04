# Message from Member World

- **Type:** Event
- **ID:** `STH_federation_flavour.136`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.136](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.136)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Message from Member World (text key `STH_federation_flavour.136.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Attention President \[Root.GetRulerName\] we formally object to your clear bias and foolish tactics in allowing these undesirable traits into the harmony that is the \[Root.GetName\], this clear failure in leadership has not gone unnoticed.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"member_world_objection"* is set
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"accessionStateLeader"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - Set Situation Locked: **no**
  - -100 Add Situation Progress
- Apply modifier **"Bad spirits across UFP Member Worlds"** for 360 days
- **Pick a random country:**
  - **Where:**
    - Country flag *"member_world_objection"* is set
  - Apply opinion modifier *"opinion_insult"* towards Target "federation temp"

## Triggered By (2)

Events that fire this event:

- [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.131.md) (`STH_federation_flavour.131`) - via option 3 "Agree an exception."
- [Slaving Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.137.md) (`STH_federation_flavour.137`) - via option 3 "Agree an exception."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.131.md) (`STH_federation_flavour.131`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.131.md) (`STH_federation_flavour.131`)
- depth 1: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.132.md) (`STH_federation_flavour.132`)
- depth 1: [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.133.md) (`STH_federation_flavour.133`)
- depth 1: [Message from Member World](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.136.md) (`STH_federation_flavour.136`) <- **this event**
- depth 2: [Bribe Requested](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.134.md) (`STH_federation_flavour.134`)
- depth 2: [\[temp_target.GetName\] refuse to change](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.135.md) (`STH_federation_flavour.135`)
- depth 2: [Slaving Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.137.md) (`STH_federation_flavour.137`)
- depth 3: [Slaving Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.138.md) (`STH_federation_flavour.138`)
- depth 4: [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.139.md) (`STH_federation_flavour.139`)
- depth 4: [\[temp_target.GetName\] refuses to change](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.140.md) (`STH_federation_flavour.140`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
