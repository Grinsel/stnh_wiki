# Custodianship Offered

- **Type:** Event
- **ID:** `sth_voth_distant_origin.510`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.510](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.510)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** Custodianship Offered (text key `sth_voth_distant_origin.510.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The current keepers of the cradle have not yielded the world, but neither have they rejected the Voth claim outright. They offer limited custodianship rights, controlled access, and a constrained recognition of ancestral standing. Some elders call this a prudent opening. Others call it an insult wrapped in ceremony.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_limited_custodianship_offered"* is set
- **Not:** Country flag *"sth_voth_limited_custodianship_accepted"* is set
- **Not:** Country flag *"sth_voth_reclamation_ultimatum_refused"* is set

## Options (2)

1. Accept the compromise for now.
2. This is insufficient.

## Option 1 of 2: Accept the compromise for now.

Button text key: `sth_voth_distant_origin.510.a`

### Effects

- Remove country flag *"sth_voth_limited_custodianship_offered"*
- Set country flag *"sth_voth_limited_custodianship_accepted"*
- Remove modifier **"Limited Custodianship"**
- Apply modifier **"Limited Custodianship"** for 3600 days
- Gain Unity +100

### Flags set

`sth_voth_limited_custodianship_accepted`

## Option 2 of 2: This is insufficient.

Button text key: `sth_voth_distant_origin.510.b`

### Effects

- Remove country flag *"sth_voth_limited_custodianship_offered"*
- Set country flag *"sth_voth_reclamation_ultimatum_refused"*
- Grant Voth Reclamation Cb Effect: **yes**

### Flags set

`sth_voth_reclamation_ultimatum_refused`

## Triggered By (1)

Events that fire this event:

- [The Voth Ultimatum](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.501.md) (`sth_voth_distant_origin.501`) - via option 2 "Offer limited custodianship rights."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Voth Ultimatum](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.501.md) (`sth_voth_distant_origin.501`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Voth Ultimatum](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.501.md) (`sth_voth_distant_origin.501`)
- depth 1: [Custodianship Offered](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.510.md) (`sth_voth_distant_origin.510`) <- **this event**
- depth 1: [A Scientific Claim Only](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.511.md) (`sth_voth_distant_origin.511`)

## Flags set by this event

`sth_voth_limited_custodianship_accepted`, `sth_voth_reclamation_ultimatum_refused`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
