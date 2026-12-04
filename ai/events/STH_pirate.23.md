# Raid Target Surrenders

- **Type:** Event
- **ID:** `STH_pirate.23`
- **Listed in:** [Events > STH_pirate](https://www.stnewhorizons.org/ai/events/groups/sth-pirate.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.23](https://www.stnewhorizons.org/events.html?namespace=STH_pirate&selectedEvent=STH_pirate.23)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_pirate` (faction: generic, category: misc, 17 events)
- **Title:** Raid Target Surrenders (text key `STH_pirate.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_pirateParty` ([image](https://www.stnewhorizons.org/pictures/pirateParty.webp))
- **Source file:** `STH_pirate_events.txt`

## Description

We have word back from our raiding force, their targets were too scared to face the force of their weapons and waved the white flag in surrender.

We have taken their resources and wealth... now we celebrate.

## Options (1)

1. Excellent.

## Option 1 of 1: Excellent.

Button text key: `STH_pirate.23.a`

### Effects

- Gain Latinum -200, Minerals -5000, Luxuries -150, Alloys -5500, Food -6000, Dilithium -300

## Triggered By (1)

Events that fire this event:

- [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`) - via option 3 "You win, take what you want."

## Event Chain

Part of a chain of 6 events linked by triggering. Chain start: [`STH_pirate.20`](https://www.stnewhorizons.org/ai/events/STH_pirate.20.md); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [`STH_pirate.20`](https://www.stnewhorizons.org/ai/events/STH_pirate.20.md)
- depth 1: [Our raiders grow restless](https://www.stnewhorizons.org/ai/events/STH_pirate.21.md) (`STH_pirate.21`)
- depth 2: [Raiders Detected approaching \[raiding_target_planet.GetName\]](https://www.stnewhorizons.org/ai/events/STH_pirate.22.md) (`STH_pirate.22`)
- depth 3: [Raid Target Surrenders](https://www.stnewhorizons.org/ai/events/STH_pirate.23.md) (`STH_pirate.23`) <- **this event**
- depth 3: [Raid Target willing to fight](https://www.stnewhorizons.org/ai/events/STH_pirate.24.md) (`STH_pirate.24`)
- depth 3: [System under raiding attack](https://www.stnewhorizons.org/ai/events/STH_pirate.25.md) (`STH_pirate.25`)

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
