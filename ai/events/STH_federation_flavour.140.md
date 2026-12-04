# \[temp_target.GetName\] refuses to change

- **Type:** Event
- **ID:** `STH_federation_flavour.140`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.140](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.140)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** \[temp_target.GetName\] refuses to change (text key `STH_federation_flavour.140.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_gornPirates` ([image](https://www.stnewhorizons.org/pictures/gornPirates.webp))
- **Source file:** `STH_federation_flavour_events.txt`

## Description

\[temp_target.GetName\] have told us that they will not change and abandon their slaving ways, as a result, they have abandoned their attempt to join us as a Member World.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"federation_temp"*
- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - **Target:**
    - Remember this as target *"temp_target"*

## Options (1)

1. Understood.

## Option 1 of 1: Understood.

Button text key: `sth_understood`

### Effects

- **Random Situation:**
  - **Where:**
    - Is Situation Type: \[Target.GetAdjective\] Integration into the \[Owner.GetAdjective\]
  - Set Situation Locked: **no**
  - Abort Situation: This
- **Pick a random country:**
  - **Where:**
    - Country flag *"federation_membership_temp"* is set
  - Set country flag *"federation_membership_abort_cooldown"* (30 years)
  - Apply opinion modifier *"opinion_insult"* towards Target "federation temp"

### Flags set

`federation_membership_abort_cooldown`

## Triggered By (1)

Events that fire this event:

- [Slaving Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.138.md) (`STH_federation_flavour.138`) - via option 2 "Reject."

## Event Chain

Part of a chain of 10 events linked by triggering. Chain start: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.131.md) (`STH_federation_flavour.131`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.131.md) (`STH_federation_flavour.131`)
- depth 1: [Criminal Underworld Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.132.md) (`STH_federation_flavour.132`)
- depth 1: [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.133.md) (`STH_federation_flavour.133`)
- depth 1: [Message from Member World](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.136.md) (`STH_federation_flavour.136`)
- depth 2: [Bribe Requested](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.134.md) (`STH_federation_flavour.134`)
- depth 2: [\[temp_target.GetName\] refuse to change](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.135.md) (`STH_federation_flavour.135`)
- depth 2: [Slaving Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.137.md) (`STH_federation_flavour.137`)
- depth 3: [Slaving Concerns](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.138.md) (`STH_federation_flavour.138`)
- depth 4: [\[temp_target.GetName\] agrees to remove crime](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.139.md) (`STH_federation_flavour.139`)
- depth 4: [\[temp_target.GetName\] refuses to change](https://www.stnewhorizons.org/ai/events/STH_federation_flavour.140.md) (`STH_federation_flavour.140`) <- **this event**

## Flags set by this event

`federation_membership_abort_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
