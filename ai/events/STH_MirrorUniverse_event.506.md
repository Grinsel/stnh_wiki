# Formation of the Alliance

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.506`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.506](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.506)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Formation of the Alliance (text key `STH_MirrorUniverse_event.506.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_alliance_logo` ([image](https://www.stnewhorizons.org/pictures/alliance_logo.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

With the treaty finally signed, we have formed the Klingon-Cardassian Alliance and have declared war upon the Terran Empire. With our combined forces we will crush the Terrans and make them pay for the atrocities they have committed against the galaxy.

All Klingon and Cardassian forces are now controlled directly by the Alliance. Klingons and Cardassians will have equal rights within the Alliance, but all other races will be enslaved. An example will be made of the Terrans and they will suffer greatly at our hand...

## Options (1)

1. Onward to Victory!

## Option 1 of 1: Onward to Victory!

Button text key: `STH_MirrorUniverse_event.506.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_MirrorUniverse_event.553](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.553.md) after 2 days
  - **For every country:**
    - **Where:**
      - Has Established Contact: Event Target:Klingon Cardassian Alliance
      - **Not:** Country flag *"terran_empire"* is set
    - Trigger event [STH_MirrorUniverse_event.510](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.510.md) after 7 days (random delay up to 3 days)
  - **Pick a random country:**
    - **Where:**
      - Country flag *"terran_empire"* is set
    - Trigger event [STH_MirrorUniverse_event.509](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.509.md) after 7 days (random delay up to 3 days)

### Triggers events

- [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.509.md) (`STH_MirrorUniverse_event.509`)
- [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.510.md) (`STH_MirrorUniverse_event.510`)
- [`STH_MirrorUniverse_event.553`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.553.md)

## Triggered By (1)

Events that fire this event:

- [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.503.md) (`STH_MirrorUniverse_event.503`) - via option 1 "Begin negotiations at once!"

## Triggers (3)

Events this event fires:

- [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.509.md) (`STH_MirrorUniverse_event.509`) - from option 1
- [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.510.md) (`STH_MirrorUniverse_event.510`) - from option 1
- [`STH_MirrorUniverse_event.553`](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.553.md) - from option 1

## Event Chain

Part of a chain of 14 events linked by triggering. Chain start: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`); this event is at depth 4.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.501.md) (`STH_MirrorUniverse_event.501`)
- depth 1: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.504.md) (`STH_MirrorUniverse_event.504`)
- depth 2: [Alliance Proposal](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.505.md) (`STH_MirrorUniverse_event.505`)
- depth 3: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.509.md) (`STH_MirrorUniverse_event.509`)
- depth 4: [Formation of the Alliance](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.506.md) (`STH_MirrorUniverse_event.506`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
