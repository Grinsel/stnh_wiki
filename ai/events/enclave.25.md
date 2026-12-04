# Mercenary Enclave Destroyed

- **Type:** Event
- **ID:** `enclave.25`
- **Listed in:** [Events > enclave](https://www.stnewhorizons.org/ai/events/groups/enclave.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.25](https://www.stnewhorizons.org/events.html?namespace=enclave&selectedEvent=enclave.25)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `enclave` (faction: generic, category: misc, 68 events)
- **Title:** Mercenary Enclave Destroyed (text key `enclave.25`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:merc_system`
- **Picture:** `sth_GFX_evt_space_debris` ([image](https://www.stnewhorizons.org/pictures/space_debris.webp))
- **Source file:** `overlord_enclaves_events.txt`

## Description

Our fleet has overcome the defenses of the mercenaries in \[merc_system.GetName\], and their station has been blown to pieces. The rest of the \[FROM.GetName\] collapsed quickly after, and their remaining fleets have disbanded. While some of the surviving captains may turn to piracy, others have announced their plans to honor smaller contracts, offering logistical support or space station garrisoning. But such trifling affairs are of little consequence. The important fact is that the Mercenary Enclave is no more, and from its wreckage we have been able to salvage a sizable amount of resources.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"destroyed_mercs"*

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `EXCELLENT`

### Effects

- Gain Alloys +2000, Energy Credits +2000

## Triggered By (1)

Events that fire this event:

- [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 4 events linked by triggering. Chain start: [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`enclave.23`](https://www.stnewhorizons.org/ai/events/enclave.23.md)
- depth 1: [`enclave.24`](https://www.stnewhorizons.org/ai/events/enclave.24.md)
- depth 1: [Mercenary Enclave Destroyed](https://www.stnewhorizons.org/ai/events/enclave.25.md) (`enclave.25`) <- **this event**
- depth 1: [Mercenary Enclave Destroyed](https://www.stnewhorizons.org/ai/events/enclave.26.md) (`enclave.26`)

## Flags set by this event

`destroyed_mercs`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
