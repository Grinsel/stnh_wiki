# Tal Shiar Trial

- **Type:** Event
- **ID:** `STH_romulan_flavour.13`
- **Listed in:** [Events > STH_romulan_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-romulan-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.13](https://www.stnewhorizons.org/events.html?namespace=STH_romulan_flavour&selectedEvent=STH_romulan_flavour.13)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_romulan_flavour` (faction: romulan, category: misc, 37 events)
- **Title:** Tal Shiar Trial (text key `STH_romulan_flavour.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_romulanCourt` ([image](https://www.stnewhorizons.org/pictures/romulanCourt.webp))
- **Source file:** `STH_romulan_flavour_events.txt`

## Description

Captain \[Root.GetLeaderName\] is led swiftly into the briefing room. The room has been configured for a standard military tribunal, though the Tal Shiar operative on the raised central chair has no official military status.

The operative gives her opening statement before an assembly of the senior crew, listing a range of apparently contradictory charges.

Captain \[Root.GetLeaderName\] listens in silence for several minutes before finally being afforded the opportunity to reply.

\[officer.GetSheHeCap\] methodically deconstructs the operative's accusations, but when asked to corroborate the information the crew offer conflicting reports. Taking a long look at \[officer.GetHerHis\] crew, Captain \[Root.GetLeaderName\]'s face draws tighter as \[officer.GetSheHe\] realises that \[officer.GetSheHe\] has been outmaneuvered. The Tal Shiar operative dismisses the audience and comes to speak to the Captain.

'If this becomes public your career is over,' she declares. 'From now on, you report to us.'

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*

## Options (1)

1. There is no other choice.

## Option 1 of 1: There is no other choice.

Button text key: `STH_romulan_flavour.13.a`

### Effects

- **The leader:**
  - Gain trait: **Arrested Development**
- **The owner:**
  - Tiny Fixed Unity Cost: **yes**

## Triggered By (1)

Events that fire this event:

- [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.11.md) (`STH_romulan_flavour.11`) - via option 1 "This is preposterous!"

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [`STH_romulan_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.10.md); this event is at depth 2.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_romulan_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.10.md)
- depth 1: [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.11.md) (`STH_romulan_flavour.11`)
- depth 1: [Tal Shiar Investigation](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.14.md) (`STH_romulan_flavour.14`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.12.md) (`STH_romulan_flavour.12`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.13.md) (`STH_romulan_flavour.13`) <- **this event**
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.15.md) (`STH_romulan_flavour.15`)
- depth 2: [Tal Shiar Trial](https://www.stnewhorizons.org/ai/events/STH_romulan_flavour.16.md) (`STH_romulan_flavour.16`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
