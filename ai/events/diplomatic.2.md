# \[From.From.Owner.GetAdj\] Commander Insults Us

- **Type:** Event
- **ID:** `diplomatic.2`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.2](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.2)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** \[From.From.Owner.GetAdj\] Commander Insults Us (text key `diplomatic.2.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:broadcasted_insult_fleet`
- **Picture:** `GFX_evt_unknown_ships` ([image](https://www.stnewhorizons.org/pictures/unknown_ships.webp))
- **Source file:** `diplomatic_events.txt`

## Description

The \[From.From.Owner.GetSpeciesNamePlural\] are well known to have few good things to say about alien lifeforms in general. Those who do diplomacy in the \[From.From.Owner.GetName\] cannot afford a short temper, as they can rarely expect anything beyond a bare minimum of respect, if that. However, while traversing \[Root.GetAdj\] space, communications usually stay within formal protocols.

Not so earlier today, when \[broadcasted_insult_leader.GetName\] decided to unleash an utterly vitriolic message on our unsuspecting public while commandeering a fleet through the \[From.From.GetStarName\] system. The commander appears to have picked up radio signals from one of our colonies and set off on a long rant about our culture and evolutionary origins. Millions have heard the message, as clearly intended. The outrage is palpable.

## Options (3)

1. \[From.From.Owner.GetName\] must immediately fire this bigot!
2. \[broadcasted_insult_leader.GetName\] must be brought to us and put to death!
3. These are just words. We can't afford to be petty.

## Option 1 of 3: \[From.From.Owner.GetName\] must immediately fire this bigot!

Button text key: `diplomatic.2.a`

### Shows if

The option is only shown if:

- **Not:** Has **Fanatic Militarist** ethic

### Effects

- **FROM:**
  - Trigger event [diplomatic.3](https://www.stnewhorizons.org/ai/events/diplomatic.3.md)

### Triggers events

- [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`)

## Option 2 of 3: \[broadcasted_insult_leader.GetName\] must be brought to us and put to death!

Button text key: `diplomatic.2.b`

### Shows if

The option is only shown if:

- **Not:** Has **Fanatic Pacifist** ethic
- Has **Militarist** ethic OR Has **Fanatic Militarist** ethic OR Has **Xenophobe** ethic OR Has **Fanatic Xenophobe** ethic

### Effects

- **FROM:**
  - Trigger event [diplomatic.4](https://www.stnewhorizons.org/ai/events/diplomatic.4.md)

### Triggers events

- [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`)

## Option 3 of 3: These are just words. We can't afford to be petty.

Button text key: `diplomatic.2.c`

### Effects

- Small Fixed Influence Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md) - via its own effects (not a specific option)

## Triggers (2)

Events this event fires:

- [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`) - from option 1
- [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`) - from option 2

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md)
- depth 1: [\[From.From.Owner.GetAdj\] Commander Insults Us](https://www.stnewhorizons.org/ai/events/diplomatic.2.md) (`diplomatic.2`) <- **this event**
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`)
- depth 3: [\[From.GetName\] Retires Commander](https://www.stnewhorizons.org/ai/events/diplomatic.5.md) (`diplomatic.5`)
- depth 3: [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`)
- depth 3: [\[From.GetName\] Extradites Commander](https://www.stnewhorizons.org/ai/events/diplomatic.6.md) (`diplomatic.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
