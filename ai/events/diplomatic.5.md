# \[From.GetName\] Retires Commander

- **Type:** Event
- **ID:** `diplomatic.5`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.5](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.5)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** \[From.GetName\] Retires Commander (text key `diplomatic.5.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_throne_room` ([image](https://www.stnewhorizons.org/pictures/throne_room.webp))
- **Source file:** `diplomatic_events.txt`

## Description

After some pressure from our diplomats to choose their leaders more carefully, \[From.GetRulerName\] has removed commander \[broadcasted_insult_leader.GetName\] from duty. The commander has not gone quietly, but sworn to clear \[broadcasted_insult_leader.GetHisHer\] name, hoping that \[From.GetAdj\] public opinion will turn aggressively against the \[Root.GetName\] in the future.

The leaders of \[From.GetName\] have nevertheless sent a clear message about future expeditions into our territory: Even if they may not like dealing with alien species, the \[Root.GetSpeciesName\] are at least to be respected in their own space.

## Options (1)

1. They better stay that course.

## Option 1 of 1: They better stay that course.

Button text key: `diplomatic.5.a`

### Effects

- Small Fixed Influence Reward: **yes**
- **Target "broadcasted insult fleet":**
  - Exile leader as: insulting_admiral

## Triggered By (1)

Events that fire this event:

- [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`) - via option 1 "Such an uncontrollable temperament is unsuitable for a commander."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md)
- depth 1: [\[From.From.Owner.GetAdj\] Commander Insults Us](https://www.stnewhorizons.org/ai/events/diplomatic.2.md) (`diplomatic.2`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`)
- depth 3: [\[From.GetName\] Retires Commander](https://www.stnewhorizons.org/ai/events/diplomatic.5.md) (`diplomatic.5`) <- **this event**
- depth 3: [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`)
- depth 3: [\[From.GetName\] Extradites Commander](https://www.stnewhorizons.org/ai/events/diplomatic.6.md) (`diplomatic.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
