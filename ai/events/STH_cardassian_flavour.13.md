# Obsidian Order Trial

- **Type:** Event
- **ID:** `STH_cardassian_flavour.13`
- **Listed in:** [Events > STH_cardassian_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-cardassian-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.13](https://www.stnewhorizons.org/events.html?namespace=STH_cardassian_flavour&selectedEvent=STH_cardassian_flavour.13)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_cardassian_flavour` (faction: cardassian, category: misc, 22 events)
- **Title:** Obsidian Order Trial (text key `STH_cardassian_flavour.13.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_cardassianCourt` ([image](https://www.stnewhorizons.org/pictures/cardassianCourt.webp))
- **Source file:** `STH_cardassian_flavour_events.txt`

## Description

Gul \[Root.GetLeaderName\] is led swiftly into the briefing room. The room has been configured for a standard military tribunal, though the Order operative on the raised central chair has no official military status.

The operative gives her opening statement before an assembly of the senior crew, listing a range of apparently contradictory charges.

Gul \[Root.GetLeaderName\] listens in silence for several minutes before finally being afforded the opportunity to reply.

\[officer.GetSheHeCap\] methodically deconstructs the operative's accusations, but when asked to corroborate the information the crew offer conflicting reports. Taking a long look at \[officer.GetHerHis\] crew, Gul \[Root.GetLeaderName\]'s face draws tighter as \[officer.GetSheHe\] realises that \[officer.GetSheHe\] has been outmaneuvered. The Obsidian Order operative dismisses the audience and comes to speak to the Gul.

'If this becomes public your career is over,' she declares. 'From now on, you report to us.'

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*

## Options (1)

1. There is no other choice.

## Option 1 of 1: There is no other choice.

Button text key: `STH_cardassian_flavour.13.a`

### Effects

- **The leader:**
  - Gain trait: **Arrested Development**
- **The owner:**
  - Tiny Fixed Influence Cost: **yes**
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_cardassian_flavour.10](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.10.md) after 10000 days (random delay up to 5000 days)
  - **Randomly choose one of:**
    - **1:**
    - **1:**
      - Trigger event [STH_cardassian_flavour.14](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.14.md) after 3600 days (random delay up to 3600 days)

### Triggers events

- [`STH_cardassian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.10.md)
- [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.14.md) (`STH_cardassian_flavour.14`)

## Triggered By (1)

Events that fire this event:

- [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) (`STH_cardassian_flavour.11`) - via option 1 "This is preposterous!"

## Triggers (2)

Events this event fires:

- [`STH_cardassian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.10.md) - from option 1
- [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.14.md) (`STH_cardassian_flavour.14`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) (`STH_cardassian_flavour.11`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.11.md) (`STH_cardassian_flavour.11`)
- depth 1: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.12.md) (`STH_cardassian_flavour.12`)
- depth 1: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.13.md) (`STH_cardassian_flavour.13`) <- **this event**
- depth 1: [`STH_cardassian_flavour.10`](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.10.md)
- depth 2: [Obsidian Order Investigation](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.14.md) (`STH_cardassian_flavour.14`)
- depth 3: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.15.md) (`STH_cardassian_flavour.15`)
- depth 3: [Obsidian Order Trial](https://www.stnewhorizons.org/ai/events/STH_cardassian_flavour.16.md) (`STH_cardassian_flavour.16`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
