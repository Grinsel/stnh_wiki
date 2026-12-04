# Space Seed

- **Type:** Event
- **ID:** `STH_space_seed_event.3`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.3](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.3)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Space Seed (text key `STH_space_seed_event.3.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_1` ([image](https://www.stnewhorizons.org/pictures/spaceSeed1.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

'Captain's log, supplemental. A full hour has elapsed since interception of the strange vessel. Our presence alongside is still being completely ignored. Although our sensors continue to show signs of equipment and life aboard, there has been no indication of danger to us.'

The Captain announced on the ship intercom for weapons department to maintain battle stations, all other decks standby alert. The Medical Officer arrives on the bridge and informs the Captain that he is picking up some form of heart beat over there, very faint and very slow. Coming from sixty to seventy bodies. The Science Officer informs the Captain that the hull of the vessel is pitted with meteor scars but still intact and that he can make out a name, SS Botany Bay. An argument ensues between the Medical Officer and the Science Officer about the Eugenics Wars and humankind's attempt to improve the human race through selective breeding. Finally Captain \[Root.GetLeaderName\] gets the two to stop arguing, and has the \[Root.GetFleetName\] rig for tractor beam and bring the SS Botany Bay along.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The owner:**
  - Set country flag *"STH_space_seed_BotanyBay"*

## Options (1)

1. The bridge is yours, Number One.

## Option 1 of 1: The bridge is yours, Number One.

Button text key: `STH_space_seed_event.3.a`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_space_seed_event.5](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) after 2 days

### Triggers events

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`)

## Triggered By (1)

Events that fire this event:

- [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`) - via option 2 "Come alongside of the vessel."

## Triggers (1)

Events this event fires:

- [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.5.md) (`STH_space_seed_event.5`) - from option 1

## Event Chain

Part of a chain of 32 events linked by triggering. Chain start: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`); this event is at depth 1.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [Unknown Vessel](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.1.md) (`STH_space_seed_event.1`)
- depth 1: [Space Seed](https://www.stnewhorizons.org/ai/events/STH_space_seed_event.3.md) (`STH_space_seed_event.3`) <- **this event**

## Flags set by this event

`STH_space_seed_BotanyBay`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
