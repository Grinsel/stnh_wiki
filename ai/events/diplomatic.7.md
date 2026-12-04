# \[From.GetName\] Defends Commander

- **Type:** Event
- **ID:** `diplomatic.7`
- **Listed in:** [Events > diplomatic](https://www.stnewhorizons.org/ai/events/groups/diplomatic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.7](https://www.stnewhorizons.org/events.html?namespace=diplomatic&selectedEvent=diplomatic.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `diplomatic` (faction: generic, category: diplomacy, 34 events)
- **Title:** \[From.GetName\] Defends Commander (text key `diplomatic.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `FROM`
- **Picture:** `GFX_evt_throne_room` ([image](https://www.stnewhorizons.org/pictures/throne_room.webp))
- **Source file:** `diplomatic_events.txt`

## Description

Our request to have \[broadcasted_insult_leader.GetName\] removed from duty has been met with an appalling lack of understanding from \[From.GetRulerTitle\] \[From.GetRulerName\] and the \[From.GetAdj\] leadership. They've responded with a message largely trying to excuse the commander's behavior, in the process suggesting, perhaps inadvertently, that some of what \[broadcasted_insult_leader.GetSheHe\] said about \[Root.GetSpeciesNamePlural\] might have rung true.

What we assumed to be the actions of one bigot has turned out to be acceptable in \[From.GetName\]. They clearly think that our people can be insulted and slandered without consequence.

## Options (1)

1. The crown is as rotten as the branches.

## Option 1 of 1: The crown is as rotten as the branches.

Button text key: `diplomatic.7.a`

## Triggered By (2)

Events that fire this event:

- [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`) - via option 2 "The broadcast sounds quite amusing. We can't fire someone for this!"
- [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`) - via option 2 "We won't hand over one of our own for the xenos to slaughter!"

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`diplomatic.1`](https://www.stnewhorizons.org/ai/events/diplomatic.1.md)
- depth 1: [\[From.From.Owner.GetAdj\] Commander Insults Us](https://www.stnewhorizons.org/ai/events/diplomatic.2.md) (`diplomatic.2`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.3.md) (`diplomatic.3`)
- depth 2: [Commander Insults the \[From.GetSpeciesNamePlural\]](https://www.stnewhorizons.org/ai/events/diplomatic.4.md) (`diplomatic.4`)
- depth 3: [\[From.GetName\] Retires Commander](https://www.stnewhorizons.org/ai/events/diplomatic.5.md) (`diplomatic.5`)
- depth 3: [\[From.GetName\] Defends Commander](https://www.stnewhorizons.org/ai/events/diplomatic.7.md) (`diplomatic.7`) <- **this event**
- depth 3: [\[From.GetName\] Extradites Commander](https://www.stnewhorizons.org/ai/events/diplomatic.6.md) (`diplomatic.6`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
