# The Ultimatum to the Cradle

- **Type:** Event
- **ID:** `sth_voth_distant_origin.500`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.500](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.500)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Ultimatum to the Cradle (text key `sth_voth_distant_origin.500.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The ministries have finished their arguments, the fleets have finished their projections, and the ancient claim now stands in formal language. The Voth are ready to issue a final demand concerning the cradle and its custodians. Whether the answer is refusal, compromise, or preparation for war, the next exchange will define the future of the Reclamation.

## Trigger Conditions

The event can only fire if:

- Voth Distant Origin Can Issue Reclamation Ultimatum: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Issue Voth Reclamation Ultimatum Effect: **yes**

## Options (1)

1. Then let the cradle hear us.

## Option 1 of 1: Then let the cradle hear us.

Button text key: `sth_voth_distant_origin.500.a`

## Triggered By (1)

Events that fire this event:

- [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`) - via option 1 "Then let the ultimatum wait only on our word."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`)
- depth 1: [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`)
- depth 2: [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`)
- depth 3: [The Voth Claim Earth](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.421.md) (`sth_voth_distant_origin.421`)
- depth 3: [The Cradle Claim Broadcast](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.422.md) (`sth_voth_distant_origin.422`)
- depth 3: [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`)
- depth 4: [The Ultimatum to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.500.md) (`sth_voth_distant_origin.500`) <- **this event**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
