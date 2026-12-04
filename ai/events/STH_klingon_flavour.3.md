# Leadership Challenge

- **Type:** Event
- **ID:** `STH_klingon_flavour.3`
- **Listed in:** [Events > STH_klingon_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-klingon-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.3](https://www.stnewhorizons.org/events.html?namespace=STH_klingon_flavour&selectedEvent=STH_klingon_flavour.3)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `STH_klingon_flavour` (faction: klingon, category: misc, 17 events)
- **Title:** Leadership Challenge (text key `STH_klingon_flavour.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `ROOT`
- **Picture:** `sth_GFX_evt_klingonLeadership2` ([image](https://www.stnewhorizons.org/pictures/klingonLeadership2.webp))
- **Source file:** `STH_klingon_flavour_events.txt`

## Description

Captain \[Root.GetLeaderName\] draws a Mek'leth and charges at \[challengingOfficer.GetName\], who deflects the blow with savage strength. Slash after slash connects Mek'leth to Mek'leth and the bridge is lit with the sparks from each clash.

\[challengingOfficer.GetName\] lunges at the Captain and powering through the parry, embeds a blade into the arm of the Captain, who kicks \[challengingOfficer.GetHerHim\] back.

The Captain, wounded, feigns left and sweeps the feet out from under the returning opponent. Falling backward, the \[challengingOfficer.GetName\]'s skull impacts the edge of the tactical console and the crack of shattering bone is heard. Blood pools around the base of the console as the bridge crew chant '\[Root.GetLeaderName\]! \[Root.GetLeaderName\]!'.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Remember this as target *"officer"*

## Options (1)

1. Qapla'!

## Option 1 of 1: Qapla'!

Button text key: `STH_klingon_flavour.3.a`

### Effects

- **The leader:**
  - Gain trait: **Maimed**
- **The owner:**
  - Small Fixed Influence Reward: **yes**
- ***Behind the scenes:***
  - **The owner:**
    - Trigger event [STH_klingon_flavour.0](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md) after 7000 days (random delay up to 5000 days)

### Triggers events

- [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md)

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **Target "challengingOfficer":**
    - Set House Temp Flag: **yes**
    - Set House Honour Impact: **yes**
    - **Kill leader:**
      - Show Notification: **no**

## Triggered By (1)

Events that fire this event:

- [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`) - via option 1 "The challenge is accepted!"

## Triggers (1)

Events this event fires:

- [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md) - from option 1

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.1.md) (`STH_klingon_flavour.1`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.2.md) (`STH_klingon_flavour.2`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.3.md) (`STH_klingon_flavour.3`) <- **this event**
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.4.md) (`STH_klingon_flavour.4`)
- depth 1: [Leadership Challenge](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.5.md) (`STH_klingon_flavour.5`)
- depth 1: [`STH_klingon_flavour.0`](https://www.stnewhorizons.org/ai/events/STH_klingon_flavour.0.md)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
