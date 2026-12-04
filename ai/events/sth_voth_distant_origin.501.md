# The Voth Ultimatum

- **Type:** Event
- **ID:** `sth_voth_distant_origin.501`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.501](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.501)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Voth Ultimatum (text key `sth_voth_distant_origin.501.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `sth_GFX_evt_voth_origin_2` ([image](https://www.stnewhorizons.org/pictures/voth_origin_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Delegates of the \[From.GetName\] have delivered a formal ultimatum concerning Earth. They now demand recognition of Voth ancestral custodianship over the cradle world and warn that continued denial will give them cause to pursue the matter by force. They have not attacked, but neither is this merely a scholarly request.

**Condition** (this text is used if):

- Is Earth Or Ufp Story Empire: **yes**
- The source exists

## Description variant 2 of 2

Envoys of the \[From.GetName\] have issued a formal ultimatum concerning Earth. They claim the world as the ancestral cradle of their civilisation and now demand recognition of Voth custodianship rights. The message stops short of war, but refusal will clearly have consequences.

**Condition** (this text is used if):

- The source exists

## Trigger Conditions

The event can only fire if:

- **For any owned planet where:**
  - Has Carrier Flag: Sol Earth
- Country flag *"sth_voth_reclamation_ultimatum_target"* is set
- The source exists
- **Not:** Is the same as The source
- **The source:**
  - Is Voth Distant Origin Country: **yes**
  - Country flag *"sth_voth_path_reclamation"* is set
  - Country flag *"sth_voth_reclamation_ultimatum_sent"* is set

## Options (4)

1. Reject the ultimatum.
2. Offer limited custodianship rights.
3. Recognise only the scientific claim.
4. Prepare Earth for war.

## Option 1 of 4: Reject the ultimatum.

Button text key: `sth_voth_distant_origin.501.a`

### Effects

- Set country flag *"sth_voth_reclamation_ultimatum_rejected"*
- Remove modifier **"Earth Defence Preparations"**
- Remove modifier **"Ultimatum Rejected"**
- Remove modifier **"Prepared for Reclamation War"**
- Apply modifier **"Earth Defence Preparations"** for 3600 days
- **The source:**
  - Set country flag *"sth_voth_reclamation_ultimatum_refused"*
  - Grant Voth Reclamation Cb Effect: **yes**

### Flags set

`sth_voth_reclamation_ultimatum_refused`, `sth_voth_reclamation_ultimatum_rejected`

## Option 2 of 4: Offer limited custodianship rights.

Button text key: `sth_voth_distant_origin.501.b`

### Effects

- Set country flag *"sth_voth_limited_custodianship_offered"*
- Gain Unity +75, Influence +50
- **The source:**
  - Set country flag *"sth_voth_limited_custodianship_offered"*
  - Trigger event [sth_voth_distant_origin.510](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.510.md) after 30 days

### Triggers events

- [Custodianship Offered](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.510.md) (`sth_voth_distant_origin.510`)

### Flags set

`sth_voth_limited_custodianship_offered`

## Option 3 of 4: Recognise only the scientific claim.

Button text key: `sth_voth_distant_origin.501.c`

### Effects

- Set country flag *"sth_voth_scientific_claim_only"*
- Gain Society Research +250, Unity +50
- **The source:**
  - Set country flag *"sth_voth_scientific_claim_only"*
  - Trigger event [sth_voth_distant_origin.511](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.511.md) after 30 days

### Triggers events

- [A Scientific Claim Only](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.511.md) (`sth_voth_distant_origin.511`)

### Flags set

`sth_voth_scientific_claim_only`

## Option 4 of 4: Prepare Earth for war.

Button text key: `sth_voth_distant_origin.501.d`

### Effects

- Set country flag *"sth_voth_earth_prepares_for_reclamation_war"*
- Remove modifier **"Earth Defence Preparations"**
- Remove modifier **"Ultimatum Rejected"**
- Remove modifier **"Prepared for Reclamation War"**
- Apply modifier **"Earth Defence Preparations"** for 3600 days
- **The source:**
  - Set country flag *"sth_voth_reclamation_ultimatum_refused"*
  - Grant Voth Reclamation Cb Effect: **yes**

### Flags set

`sth_voth_earth_prepares_for_reclamation_war`, `sth_voth_reclamation_ultimatum_refused`

## Triggers (2)

Events this event fires:

- [Custodianship Offered](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.510.md) (`sth_voth_distant_origin.510`) - from option 2
- [A Scientific Claim Only](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.511.md) (`sth_voth_distant_origin.511`) - from option 3

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Voth Ultimatum](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.501.md) (`sth_voth_distant_origin.501`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Voth Ultimatum](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.501.md) (`sth_voth_distant_origin.501`) <- **this event**
- depth 1: [Custodianship Offered](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.510.md) (`sth_voth_distant_origin.510`)
- depth 1: [A Scientific Claim Only](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.511.md) (`sth_voth_distant_origin.511`)

## Flags set by this event

`sth_voth_earth_prepares_for_reclamation_war`, `sth_voth_limited_custodianship_offered`, `sth_voth_reclamation_ultimatum_refused`, `sth_voth_reclamation_ultimatum_rejected`, `sth_voth_scientific_claim_only`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
