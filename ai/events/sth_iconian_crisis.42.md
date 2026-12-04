# sth_iconian_crisis.42

- **Type:** Event
- **ID:** `sth_iconian_crisis.42`
- **Listed in:** [Events > sth_iconian_crisis](https://www.stnewhorizons.org/ai/events/groups/sth-iconian-crisis.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.42](https://www.stnewhorizons.org/events.html?namespace=sth_iconian_crisis&selectedEvent=sth_iconian_crisis.42)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_iconian_crisis` (faction: generic, category: crisis, 34 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_iconian_events.txt`

## Trigger Conditions

The event can only fire if:

- Country flag *"iconian_empire"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Every Owned Army:**
  - **Where:**
    - Army Type: Iconian Army
  - Remove Army: **yes**
- **For every owned fleet:**
  - **Where:**
    - Ship class is **Military Ship**
  - Set Location: Owner.Capital Star
- **Every War:**
  - **Where:**
    - **Any War Participant:**
      - Country flag *"iconian_empire"* is set
  - End War Effect: **yes**
- Set Country Type: Unaffected Race
- **Set Faction Hostility:**
  - Set Neutral: **yes**
- **For every country:**
  - **Where:**
    - Is player-controlled OR Country flag *"iconian_crisis_starting_country"* is set
  - Trigger event [sth_iconian_crisis.43](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.43.md) after 5 days (random delay up to 2 days)

## Triggered By (1)

Events that fire this event:

- [\[Root.GetName\] has been reclaimed](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.41.md) (`sth_iconian_crisis.41`) - via option 1 "An important victory."

## Triggers (1)

Events this event fires:

- [Iconian Empire Defeated](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.43.md) (`sth_iconian_crisis.43`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [\[Root.GetName\] has been reclaimed](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.41.md) (`sth_iconian_crisis.41`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [\[Root.GetName\] has been reclaimed](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.41.md) (`sth_iconian_crisis.41`)
- depth 1: [`sth_iconian_crisis.42`](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.42.md) <- **this event**
- depth 2: [Iconian Empire Defeated](https://www.stnewhorizons.org/ai/events/sth_iconian_crisis.43.md) (`sth_iconian_crisis.43`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
