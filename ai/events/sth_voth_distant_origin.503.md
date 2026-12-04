# The Cradle Without a Voice

- **Type:** Event
- **ID:** `sth_voth_distant_origin.503`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.503](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.503)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Cradle Without a Voice (text key `sth_voth_distant_origin.503.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

Our final demand has found no sovereign voice to answer it. Earth endures in the recovered record, yet no usable authority now stands ready to receive an ultimatum on its behalf. The Ministry cannot prosecute a formal reclamation against absence itself, but neither can it forget what has been learned.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_reclamation_no_earth_owner_for_ultimatum"* is set

## Options (1)

1. Then the claim must wait.

## Option 1 of 1: Then the claim must wait.

Button text key: `sth_voth_distant_origin.503.a`

### Effects

- Remove country flag *"sth_voth_reclamation_no_earth_owner_for_ultimatum"*
- Gain Unity +150
- Set variable *"sth_voth_reclamation_pressure"* = 1

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
