# Revolution

- **Type:** Event
- **ID:** `STH_MirrorUniverse_event.80`
- **Listed in:** [Events > STH_MirrorUniverse_event](https://www.stnewhorizons.org/ai/events/groups/sth-mirroruniverse-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.80](https://www.stnewhorizons.org/events.html?namespace=STH_MirrorUniverse_event&selectedEvent=STH_MirrorUniverse_event.80)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_MirrorUniverse_event` (faction: mirror, category: misc, 98 events)
- **Title:** Revolution (text key `STH_MirrorUniverse_event.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `root`
- **Picture:** `sth_GFX_evt_empire_fleet` ([image](https://www.stnewhorizons.org/pictures/empire_fleet.webp))
- **Source file:** `STH_MirrorUniverse_events.txt`

## Description

Commander \[terran_mirrorMirror_first_officer.GetName\] quickly discovered that there were quite a few crew members who were ready to rise up against Captain \[Root.GetLeaderName\]. It did not take long to eliminate the Captain's loyalists and finally confront the Captain.

Captain \[Root.GetLeaderName\] furiously screamed that the mutineers were traitors to the \[Root.Owner.GetName\] and that they would all be executed, but it was the Captain who died that day.

With the Captain eliminated, \[terran_mirrorMirror_first_officer.GetName\] is now in command of the \[Root.GetName\], and the revolution may begin...

## Options (1)

1. The long journey begins...

## Option 1 of 1: The long journey begins...

Button text key: `STH_MirrorUniverse_event.80.a`

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Negotiate Surrender
    - Location: Event Target:Terran MirrorMirror Colony Planet
- ***Behind the scenes:***
  - **The fleet:**
    - **Kill leader:**
      - Show Notification: **no**
    - Set Leader: Terran MirrorMirror First Officer
    - **The leader:**
      - +500 Add Experience
      - Gain trait: **Parallel Survivor**

## Triggered By (1)

Events that fire this event:

- [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) (`STH_MirrorUniverse_event.78`) - via option 2 "Negotiate surrender terms"

## Event Chain

Part of a chain of 13 events linked by triggering. Chain start: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`); this event is at depth 5.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [\[terran_mirrorMirror_colony_country.GetName\]](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.68.md) (`STH_MirrorUniverse_event.68`)
- depth 1: [Transporter Accident](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.69.md) (`STH_MirrorUniverse_event.69`)
- depth 2: [Confrontation](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.70.md) (`STH_MirrorUniverse_event.70`)
- depth 3: [Transporter Success](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.73.md) (`STH_MirrorUniverse_event.73`)
- depth 4: [Orders](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.78.md) (`STH_MirrorUniverse_event.78`)
- depth 5: [Revolution](https://www.stnewhorizons.org/ai/events/STH_MirrorUniverse_event.80.md) (`STH_MirrorUniverse_event.80`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
