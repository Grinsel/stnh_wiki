# The Voth Claim Earth

- **Type:** Event
- **ID:** `sth_voth_distant_origin.421`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.421](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.421)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Voth Claim Earth (text key `sth_voth_distant_origin.421.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The \[From.GetName\] have delivered a formal declaration concerning \[FromFrom.GetName\]. They speak not in the language of immediate war, but of ancestral custodianship and historical right. The message stops short of an ultimatum, yet its meaning is unmistakable: the Voth consider Earth bound to their deepest origin.

## Trigger Conditions

The event can only fire if:

- **For any owned planet where:**
  - Has Carrier Flag: Sol Earth
- The source exists
- **Not:** Is the same as The source
- **The source:**
  - Is Voth Distant Origin Country: **yes**
  - Country flag *"sth_voth_path_reclamation"* is set
  - Country flag *"sth_voth_sent_cradle_custodianship_notice"* is set

## Options (4)

1. Reject the claim outright.
2. Offer a scientific compromise.
3. Prepare to defend Earth.
4. Appeal to allies.

## Option 1 of 4: Reject the claim outright.

Button text key: `sth_voth_distant_origin.421.a`

### Effects

- Set country flag *"sth_voth_cradle_claim_rejected"*
- Remove modifier **"Earth Defence Preparations"**
- Apply modifier **"Earth Defence Preparations"** for 3600 days
- Gain Unity +100
- **The source:**
  - Set country flag *"sth_voth_cradle_claim_rejected"*
  - Set variable *"sth_voth_reclamation_pressure"* = 2

### Flags set

`sth_voth_cradle_claim_rejected`

## Option 2 of 4: Offer a scientific compromise.

Button text key: `sth_voth_distant_origin.421.b`

### Effects

- Set country flag *"sth_voth_cradle_compromise_offered"*
- Gain Unity +75, Influence +50
- **The source:**
  - Set country flag *"sth_voth_cradle_compromise_offered"*
  - Gain Unity +75

### Flags set

`sth_voth_cradle_compromise_offered`

## Option 3 of 4: Prepare to defend Earth.

Button text key: `sth_voth_distant_origin.421.c`

### Effects

- Set country flag *"sth_voth_earth_defence_preparations"*
- Remove modifier **"Earth Defence Preparations"**
- Apply modifier **"Earth Defence Preparations"** for 3600 days
- Gain Unity +100
- **The source:**
  - Set country flag *"sth_voth_earth_defence_detected"*
  - Set variable *"sth_voth_reclamation_pressure"* = 1

### Flags set

`sth_voth_earth_defence_detected`, `sth_voth_earth_defence_preparations`

## Option 4 of 4: Appeal to allies.

Button text key: `sth_voth_distant_origin.421.d`

### Effects

- Set country flag *"sth_voth_earth_appeals_to_allies"*
- Gain Unity +100, Influence +100
- **The source:**
  - Set country flag *"sth_voth_earth_appeals_to_allies"*
  - Set variable *"sth_voth_reclamation_pressure"* = 1

### Flags set

`sth_voth_earth_appeals_to_allies`

## Triggered By (1)

Events that fire this event:

- [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`) - via option 1 "Send a formal notice of ancestral custodianship."

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`); this event is at depth 3.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`)
- depth 1: [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`)
- depth 2: [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`)
- depth 3: [The Voth Claim Earth](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.421.md) (`sth_voth_distant_origin.421`) <- **this event**
- depth 3: [The Cradle Claim Broadcast](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.422.md) (`sth_voth_distant_origin.422`)
- depth 3: [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`)
- depth 4: [The Ultimatum to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.500.md) (`sth_voth_distant_origin.500`)

## Flags set by this event

`sth_voth_cradle_claim_rejected`, `sth_voth_cradle_compromise_offered`, `sth_voth_earth_appeals_to_allies`, `sth_voth_earth_defence_detected`, `sth_voth_earth_defence_preparations`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
