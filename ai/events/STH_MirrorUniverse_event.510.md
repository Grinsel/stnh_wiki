# Formation of the Alliance

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.510`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.510](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.510)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Formation of the Alliance (text key `STH_MirrorUniverse_event.510.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alliance_logo` ([image](https://www.stnewhorizons.org/pictures/alliance_logo.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

The Klingon Empire and Cardassian Union have formed an Alliance against the Terran Empire! They are hoping that by combining their forces they stand a chance at defeating them.

We will have to keep an eye on this new power, and hope that if they do defeat the Terrans they don't turn their attention towards us shortly afterwards!

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - Country flag *"mirror_cardassian_union"* is set
  - Country flag *"terran_empire"* is set
  - Country flag *"mirror_klingon_empire"* is set

## Options (1)

1. Troubling...

## Option 1 of 1: Troubling...

Button text key: `STH_MirrorUniverse_event.510.a`

## Triggered By (2)

Events that fire this event:

- [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.505.md) (`STH_MirrorUniverse_event.505`) - via option 1 "Onward to Victory!"
- [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.506.md) (`STH_MirrorUniverse_event.506`) - via option 1 "Onward to Victory!"

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`); this event is at depth 3.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`)
- depth 1: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.504.md) (`STH_MirrorUniverse_event.504`)
- depth 2: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.505.md) (`STH_MirrorUniverse_event.505`)
- depth 3: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.510.md) (`STH_MirrorUniverse_event.510`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
