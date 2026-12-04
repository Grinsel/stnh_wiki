# Commander Insults the \[From.GetSpeciesNamePlural\]

- **Type:** Event
- **ID:** `diplomatic.4`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.4](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.4)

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

\[broadcasted_insult_leader.GetName\] has apologized privately, claiming to have been annoyed listening to a local radio channel. The \[From.GetAdj\] government are calling for the offender to be executed and want \[broadcasted_insult_leader.GetHimHer\] extracted to \[From.GetHomeWorldName\].

## Options (2)

1. One life is a small price to settle a dispute among millions.
2. We won't hand over one of our own for the xenos to slaughter!

## Option 1 of 2: One life is a small price to settle a dispute among millions.

Button text key: `diplomatic.4.a`

### Effects

- **FROM:**
  - Trigger event [diplomatic.6](https://www.stnewhorizons.org/ai/events/diplomatic.6.md)

### Triggers events

- [\[From.GetName\] Extradites Commander](https://www.stnewhorizons.org/ai/events/diplomatic.6.md) (`diplomatic.6`)

## Option 2 of 2: We won't hand over one of our own for the xenos to slaughter!

Button text key: `diplomatic.4.b`

### Effects

- **FROM:**
  - Apply opinion modifier *"opinion_insult"* towards FROM
  - Trigger event [diplomatic.7](https://www.stnewhorizons.org/ai/events/diplomatic.7.md)

### Triggers events

- [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`)

## Triggered By (1)

Events that fire this event:

- [\[From.From.Owner.GetAdj\] Commander Insults Us](https://www.stnewhorizons.org/ai/events/diplomatic.2.md) (`diplomatic.2`) - via option 2 "\[broadcasted_insult_leader.GetName\] must be brought to us and put to death!"

## Triggers (2)

Events this event fires:

- [\[From.GetName\] Extradites Commander](https://www.stnewhorizons.org/ai/events/diplomatic.6.md) (`diplomatic.6`) - from option 1
- [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md)
- depth 1: [\[From.From.Owner.GetAdj\] Commander Insults Us](https://www.stnewhorizons.org/ai/events/diplomatic.2.md) (`diplomatic.2`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`) <- **this event**
- depth 3: [\[From.GetName\] Retires Commander](https://www.stnewhorizons.org/ai/events/diplomatic.5.md) (`diplomatic.5`)
- depth 3: [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`)
- depth 3: [\[From.GetName\] Extradites Commander](https://www.stnewhorizons.org/ai/events/diplomatic.6.md) (`diplomatic.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
