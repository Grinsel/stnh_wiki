# Remembering The Voice Wars

- **Type:** Event
- **ID:** `STH_tellarite_flavour.101`
- **Listed in:** [Events > STH_tellarite_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-tellarite-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_flavour&selectedEvent=STH_tellarite_flavour.101](https://www.stnewhorizons.org/events.html?namespace=STH_tellarite_flavour&selectedEvent=STH_tellarite_flavour.101)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tellarite_flavour` (faction: generic, category: misc, 7 events)
- **Title:** Remembering The Voice Wars (text key `STH_tellarite_flavour.101.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationTellar` ([image](https://www.stnewhorizons.org/pictures/federationTellar.webp))
- **Source file:** `STH_tellarite_flavour_events.txt`

## Description

Nearly five hundred Tellarite years ago, the Voice Wars laid waste to much of Tellar. What began as a healthy competition to create the most effective language to engage in debate with, the various nations soon escalated the contest into outright war. Eventually the use of chemical agents brought the death toll to a devastating hundred million.

Only through the courageous efforts of the 'Conspiracy of Heroes' was Tellar able to find peace.

Led by Semesh glasch Yov, a general of the United Provinces of Koyen and her rival Bursh chim Balkar, an admiral of the Nivel Republic, the Conspiracy simultaneously deposed the leadership of the largest Tellarite nations and signed an immediate armistice.

Today, many Tellarites across the \[Root.GetName\] feel that the Voice Wars have been forgotten. A public memorial campaign for the quincentenary would allow the lessons of the past to not be forgotten.

## Options (2)

1. Fund the public memorial campaign.
2. History is best left in the past.

## Option 1 of 2: Fund the public memorial campaign.

Button text key: `STH_tellarite_flavour.101.a`

### Effects

- **Enable special project:**
  - Name: Remembering The Voice Wars
  - Location: Root.Capital Scope
  - Owner: Root

## Option 2 of 2: History is best left in the past.

Button text key: `STH_tellarite_flavour.101.b`

### Effects

- Tiny Fixed Influence Cost: **yes**
- Set country flag *"STH_tellarite_flavour.101.complete"*

### Flags set

`STH_tellarite_flavour.101.complete`

## Triggered By (1)

Events that fire this event:

- [`STH_tellarite_flavour.100`](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.100.md) - via its own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [`STH_tellarite_flavour.100`](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.100.md); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_tellarite_flavour.100`](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.100.md)
- depth 1: [Remembering The Voice Wars](https://www.stnewhorizons.org/ai/events/STH_tellarite_flavour.101.md) (`STH_tellarite_flavour.101`) <- **this event**

## Flags set by this event

`STH_tellarite_flavour.101.complete`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
