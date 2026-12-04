# The Ultimatum Prepared

- **Type:** Event
- **ID:** `sth_voth_distant_origin.430`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.430](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.430)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Ultimatum Prepared (text key `sth_voth_distant_origin.430.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The doctrine is set. The fleets are measured. The political responses of Earth and its guardians have been weighed. The Ministry has not yet issued its final demand, but the machinery behind that demand now stands ready. The next step will be an ultimatum.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_reclamation"* is set
- Country flag *"sth_voth_reclamation_arc_started"* is set
- **Not:** Country flag *"sth_voth_cradle_reclaimed"* is set
- Country flag *"sth_voth_sent_cradle_custodianship_notice"* is set OR Country flag *"sth_voth_reclamation_prepares_in_silence"* is set OR Country flag *"sth_voth_public_cradle_claim"* is set
- **Not:** Country flag *"sth_voth_reclamation_ultimatum_ready"* is set

## Options (1)

1. Then let the ultimatum wait only on our word.

## Option 1 of 1: Then let the ultimatum wait only on our word.

Button text key: `sth_voth_distant_origin.430.a`

### Effects

- Find Voth Distant Origin Earth Effect: **yes**
- **If the following is true:**
  - Voth Distant Origin Voth Owns Earth: OR Voth Distant Origin Voth Controls Earth:
- **Then do:**
  - Resolve Voth Already Holds Cradle Effect: **yes**
- **Otherwise:**
  - Set country flag *"sth_voth_reclamation_ultimatum_ready"*
  - Remove modifier **"Reclamation Ultimatum Ready"**
  - Apply modifier **"Reclamation Ultimatum Ready"** for -1 days
  - Gain Unity +150, Influence +75
  - *Log: "VOTH DISTANT ORIGIN: Reclamation ultimatum ready"*
  - Trigger event [sth_voth_distant_origin.500](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.500.md) after 720 days

### Triggers events

- [The Ultimatum to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.500.md) (`sth_voth_distant_origin.500`)

### Flags set

`sth_voth_reclamation_ultimatum_ready`

## Triggered By (1)

Events that fire this event:

- [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`) - via option 1 "Send a formal notice of ancestral custodianship.", option 2 "Say nothing. Continue preparations.", option 3 "Broadcast the truth to the quadrant."

## Triggers (1)

Events this event fires:

- [The Ultimatum to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.500.md) (`sth_voth_distant_origin.500`) - from option 1

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`)
- depth 1: [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`)
- depth 2: [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`)
- depth 3: [The Voth Claim Earth](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.421.md) (`sth_voth_distant_origin.421`)
- depth 3: [The Cradle Claim Broadcast](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.422.md) (`sth_voth_distant_origin.422`)
- depth 3: [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`) <- **this event**
- depth 4: [The Ultimatum to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.500.md) (`sth_voth_distant_origin.500`)

## Flags set by this event

`sth_voth_reclamation_ultimatum_ready`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
