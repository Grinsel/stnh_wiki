# Commander Insults the \[From.GetSpeciesNamePlural\]

- **Type:** Event
- **ID:** `diplomatic.3`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.3](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.3)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** Commander Insults the \[From.GetSpeciesNamePlural\] (text key `diplomatic.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:broadcasted_insult_fleet`
- **Picture:** `GFX_evt_throne_room` ([image](https://www.stnewhorizons.org/pictures/throne_room.webp))
- **Source file:** `diplomatic_events.txt`

## Description

Although few among us enjoy spending time around \[From.GetSpeciesNamePluralInsult\], or xenos in general, most of us try to avoid announcing our distaste at inopportune times. Commander \[broadcasted_insult_leader.GetName\] has apparently discarded all such concerns when broadcasting a vicious diatribe about the \[From.GetSpeciesName\] people while traveling \[From.GetAdj\] space. The list of claims about their inferior nature had made for acceptable small talk on \[Root.GetHomeWorldName\], but has caused a diplomatic incident with the locals.

\[broadcasted_insult_leader.GetName\] has apologized privately, claiming to have been annoyed listening to a local radio channel. The \[From.GetAdj\] government are calling for the offender to resign immediately.

## Options (2)

1. Such an uncontrollable temperament is unsuitable for a commander.
2. The broadcast sounds quite amusing. We can't fire someone for this!

## Option 1 of 2: Such an uncontrollable temperament is unsuitable for a commander.

Button text key: `diplomatic.3.a`

### Effects

- **FROM:**
  - Trigger event [diplomatic.5](https://www.stnewhorizons.org/ai/events/diplomatic.5.md)

### Triggers events

- [\[From.GetName\] Retires Commander](https://www.stnewhorizons.org/ai/events/diplomatic.5.md) (`diplomatic.5`)

## Option 2 of 2: The broadcast sounds quite amusing. We can't fire someone for this!

Button text key: `diplomatic.3.b`

### Effects

- **FROM:**
  - Apply opinion modifier *"opinion_insult"* towards ROOT
  - Trigger event [diplomatic.7](https://www.stnewhorizons.org/ai/events/diplomatic.7.md)

### Triggers events

- [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`)

## Triggered By (1)

Events that fire this event:

- [\[From.From.Owner.GetAdj\] Commander Insults Us](https://www.stnewhorizons.org/ai/events/diplomatic.2.md) (`diplomatic.2`) - via option 1 "\[From.From.Owner.GetName\] must immediately fire this bigot!"

## Triggers (2)

Events this event fires:

- [\[From.GetName\] Retires Commander](https://www.stnewhorizons.org/ai/events/diplomatic.5.md) (`diplomatic.5`) - from option 1
- [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md)
- depth 1: [\[From.From.Owner.GetAdj\] Commander Insults Us](https://www.stnewhorizons.org/ai/events/diplomatic.2.md) (`diplomatic.2`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`) <- **this event**
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`)
- depth 3: [\[From.GetName\] Retires Commander](https://www.stnewhorizons.org/ai/events/diplomatic.5.md) (`diplomatic.5`)
- depth 3: [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`)
- depth 3: [\[From.GetName\] Extradites Commander](https://www.stnewhorizons.org/ai/events/diplomatic.6.md) (`diplomatic.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
