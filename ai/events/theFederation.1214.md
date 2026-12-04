# Incoming Demand!

- **Type:** Event
- **ID:** `theFederation.1214`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1214](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1214)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Incoming Demand! (text key `theFederation.1214.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_mechanics.txt`

## Description

Attention \[Root.GetName\] I am contacting you on behalf of the United Federation of Planets, your criminal branch on \[target_branch_office_world.GetName\] is harming the Federation Citizens of this world, we ask for its immediate removal or we shall take actions into our own hands.

## Options (3)

1. Remove the Office quietly.
2. Remove the Office Angrily.
3. We will not comply!

## Option 1 of 3: Remove the Office quietly.

Button text key: `theFederation.1214.a`

### Effects

- **Target "united federation of planets":**
  - Trigger event [theFederation.1215](https://www.stnewhorizons.org/ai/events/theFederation.1215.md) after 2 days

### Triggers events

- [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1215.md) (`theFederation.1215`)

## Option 2 of 3: Remove the Office Angrily.

Button text key: `theFederation.1214.b`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: Event Target:United Federation Of Planets
  - `days = 600`
- **Target "united federation of planets":**
  - Trigger event [theFederation.1215](https://www.stnewhorizons.org/ai/events/theFederation.1215.md) after 2 days

### Triggers events

- [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1215.md) (`theFederation.1215`)

## Option 3 of 3: We will not comply!

Button text key: `theFederation.1214.c`

### Effects

- Apply opinion modifier *"opinion_insult"* towards Target "united federation of planets"
- **Add Casus Belli:**
  - Type: Cb Revenge
  - Who: Event Target:United Federation Of Planets
  - `days = 600`
- **Target "united federation of planets":**
  - Trigger event [theFederation.1216](https://www.stnewhorizons.org/ai/events/theFederation.1216.md) after 2 days

### Triggers events

- [Branch Office Remains Open!](https://www.stnewhorizons.org/ai/events/theFederation.1216.md) (`theFederation.1216`)

## Triggered By (1)

Events that fire this event:

- [Clearing Crime](https://www.stnewhorizons.org/ai/events/theFederation.1213.md) (`theFederation.1213`) - via option 1 "Demand the Branch be closed."

## Triggers (2)

Events this event fires:

- [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1215.md) (`theFederation.1215`) - from option 1, option 2
- [Branch Office Remains Open!](https://www.stnewhorizons.org/ai/events/theFederation.1216.md) (`theFederation.1216`) - from option 3

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [Clearing Crime](https://www.stnewhorizons.org/ai/events/theFederation.1213.md) (`theFederation.1213`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Clearing Crime](https://www.stnewhorizons.org/ai/events/theFederation.1213.md) (`theFederation.1213`)
- depth 1: [Incoming Demand!](https://www.stnewhorizons.org/ai/events/theFederation.1214.md) (`theFederation.1214`) <- **this event**
- depth 2: [Branch Office Closed](https://www.stnewhorizons.org/ai/events/theFederation.1215.md) (`theFederation.1215`)
- depth 2: [Branch Office Remains Open!](https://www.stnewhorizons.org/ai/events/theFederation.1216.md) (`theFederation.1216`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
