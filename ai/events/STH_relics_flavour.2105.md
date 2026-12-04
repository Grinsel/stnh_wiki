# Tantalus Field

- **Type:** Event
- **ID:** `STH_relics_flavour.2105`
- **Listed in:** [Events > STH_relics_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-relics-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2105](https://www.stnewhorizons.org/events.html?namespace=STH_relics_flavour&selectedEvent=STH_relics_flavour.2105)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_relics_flavour` (faction: generic, category: misc, 98 events)
- **Title:** Tantalus Field (text key `STH_relics_flavour.2105.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_tantalusDevice` ([image](https://www.stnewhorizons.org/pictures/tantalusDevice.webp))
- **Source file:** `STH_relics_flavour.txt`

## Description

'A target has been acquired within the \[From.GetName\]. Shall I activate the Tantalus field?' asks one of your consorts.

## Options (2)

1. Proceed.
2. Select a new target.

## Option 1 of 2: Proceed.

Button text key: `STH_relics_flavour.2105.a`

### Requires

The option can only be picked if:

- The source exists

### Effects

- **The source:**
  - Set country flag *"leaderKill"* (600 days)
  - Trigger event [STH_relics_flavour.2103](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2103.md) after 90 days

### Triggers events

- [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2103.md) (`STH_relics_flavour.2103`)

### Flags set

`leaderKill`

## Option 2 of 2: Select a new target.

Button text key: `STH_relics_flavour.2105.b`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_relics_flavour.2101](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md)

### Triggers events

- [Tantalus Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md) (`STH_relics_flavour.2101`)

## Triggered By (1)

Events that fire this event:

- [Tantalus Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md) (`STH_relics_flavour.2101`) - via option 1 "Target the \[leaderKillCandidatePrior.GetName\].", option 2 "Target the \[leaderKillCandidate1.GetName\].", option 3 "Target the \[leaderKillCandidate2.GetName\].", option 4 "Target the \[leaderKillCandidate3.GetName\].", option 5 "Target the \[leaderKillCandidate4.GetName\]."

## Triggers (2)

Events this event fires:

- [Tantalus Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md) (`STH_relics_flavour.2101`) - from option 2
- [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2103.md) (`STH_relics_flavour.2103`) - from option 1

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2105.md) (`STH_relics_flavour.2105`) <- **this event**
- depth 1: [Tantalus Device](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2101.md) (`STH_relics_flavour.2101`)
- depth 1: [Leader Killed!](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2103.md) (`STH_relics_flavour.2103`)
- depth 2: [Tantalus Field](https://www.stnewhorizons.org/ai/events/STH_relics_flavour.2104.md) (`STH_relics_flavour.2104`)

## Flags set by this event

`leaderKill`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
