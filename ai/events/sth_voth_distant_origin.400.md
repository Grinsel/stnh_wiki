# sth_voth_distant_origin.400.name

- **Type:** Event
- **ID:** `sth_voth_distant_origin.400`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.400](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.400)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** sth_voth_distant_origin.400.name (as shown in the wiki's event list; text key `sth_voth_distant_origin.400.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_city_ship_2` ([image](https://www.stnewhorizons.org/pictures/voth_city_ship_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The Ministry now speaks of Earth not as a remote ancestral curiosity, but as the lost cradle of the Voth people. The debate has moved beyond proof. What remains is the doctrine of entitlement: what the Voth may claim, what they must preserve, and how far they are prepared to go.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_path_reclamation"* is set
- Country flag *"sth_voth_reclamation_arc_started"* is set
- **Not:** Country flag *"sth_voth_cradle_reclaimed"* is set
- **Not:** Country flag *"sth_voth_sacred_reclamation_mandate"* is set
- **Not:** Country flag *"sth_voth_cradle_custodianship_claim"* is set
- **Not:** Country flag *"sth_voth_reclamation_legal_case"* is set

## Options (3)

1. Prepare a sacred mandate.
2. Frame the claim as custodianship.
3. Build the case before the fleet moves.

## Option 1 of 3: Prepare a sacred mandate.

Button text key: `sth_voth_distant_origin.400.a`

### Effects

- Remove country flag *"sth_voth_cradle_custodianship_claim"*
- Remove country flag *"sth_voth_reclamation_legal_case"*
- Remove modifier **"Cradle Custodianship Claim"**
- Remove modifier **"Reclamation Legal Case"**
- Set country flag *"sth_voth_sacred_reclamation_mandate"*
- Remove modifier **"Sacred Reclamation Mandate"**
- Apply modifier **"Sacred Reclamation Mandate"** for 7200 days
- Set variable *"sth_voth_reclamation_pressure"* = 1
- Gain Unity +150, Influence +50
- Trigger event [sth_voth_distant_origin.410](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) after 180 days

### Triggers events

- [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`)

### Flags set

`sth_voth_sacred_reclamation_mandate`

## Option 2 of 3: Frame the claim as custodianship.

Button text key: `sth_voth_distant_origin.400.b`

### Effects

- Remove country flag *"sth_voth_sacred_reclamation_mandate"*
- Remove country flag *"sth_voth_reclamation_legal_case"*
- Remove modifier **"Sacred Reclamation Mandate"**
- Remove modifier **"Reclamation Legal Case"**
- Set country flag *"sth_voth_cradle_custodianship_claim"*
- Remove modifier **"Cradle Custodianship Claim"**
- Apply modifier **"Cradle Custodianship Claim"** for 7200 days
- Set variable *"sth_voth_reclamation_pressure"* = 1
- Gain Unity +125, Influence +75
- Trigger event [sth_voth_distant_origin.410](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) after 180 days

### Triggers events

- [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`)

### Flags set

`sth_voth_cradle_custodianship_claim`

## Option 3 of 3: Build the case before the fleet moves.

Button text key: `sth_voth_distant_origin.400.c`

### Effects

- Remove country flag *"sth_voth_sacred_reclamation_mandate"*
- Remove country flag *"sth_voth_cradle_custodianship_claim"*
- Remove modifier **"Sacred Reclamation Mandate"**
- Remove modifier **"Cradle Custodianship Claim"**
- Set country flag *"sth_voth_reclamation_legal_case"*
- Remove modifier **"Reclamation Legal Case"**
- Apply modifier **"Reclamation Legal Case"** for 7200 days
- Gain Influence +100, Society Research +150
- Trigger event [sth_voth_distant_origin.410](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) after 180 days

### Triggers events

- [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`)

### Flags set

`sth_voth_reclamation_legal_case`

## Triggers (1)

Events this event fires:

- [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`) - from option 1, option 2, option 3

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [sth_voth_distant_origin.400.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.400.md) (`sth_voth_distant_origin.400`) <- **this event**
- depth 1: [War Councils of the Ministry](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.410.md) (`sth_voth_distant_origin.410`)
- depth 2: [The Claim to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.420.md) (`sth_voth_distant_origin.420`)
- depth 3: [The Voth Claim Earth](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.421.md) (`sth_voth_distant_origin.421`)
- depth 3: [The Cradle Claim Broadcast](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.422.md) (`sth_voth_distant_origin.422`)
- depth 3: [The Ultimatum Prepared](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.430.md) (`sth_voth_distant_origin.430`)
- depth 4: [The Ultimatum to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.500.md) (`sth_voth_distant_origin.500`)

## Flags set by this event

`sth_voth_cradle_custodianship_claim`, `sth_voth_reclamation_legal_case`, `sth_voth_sacred_reclamation_mandate`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
