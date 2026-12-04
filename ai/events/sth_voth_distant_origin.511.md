# A Scientific Claim Only

- **Type:** Event
- **ID:** `sth_voth_distant_origin.511`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.511](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.511)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** A Scientific Claim Only (text key `sth_voth_distant_origin.511.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The response from Earth's custodians acknowledges the Voth origin story only as a scientific matter. Research may proceed, archives may open in part, but the cradle itself remains outside any recognized Voth custodianship. To moderates this is progress. To hardliners it is denial by softer words.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_scientific_claim_only"* is set
- **Not:** Country flag *"sth_voth_scientific_claim_accepted"* is set
- **Not:** Country flag *"sth_voth_reclamation_ultimatum_refused"* is set

## Options (2)

1. Take the recognition and continue the work.
2. They deny the cradle itself.

## Option 1 of 2: Take the recognition and continue the work.

Button text key: `sth_voth_distant_origin.511.a`

### Effects

- Remove country flag *"sth_voth_scientific_claim_only"*
- Set country flag *"sth_voth_scientific_claim_accepted"*
- Remove modifier **"Scientific Recognition of Origin"**
- Gain Society Research +300, Unity +75

### Flags set

`sth_voth_scientific_claim_accepted`

## Option 2 of 2: They deny the cradle itself.

Button text key: `sth_voth_distant_origin.511.b`

### Effects

- Remove country flag *"sth_voth_scientific_claim_only"*
- Set country flag *"sth_voth_reclamation_ultimatum_refused"*
- Grant Voth Reclamation Cb Effect: **yes**

### Flags set

`sth_voth_reclamation_ultimatum_refused`

## Triggered By (1)

Events that fire this event:

- [The Voth Ultimatum](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.501.md) (`sth_voth_distant_origin.501`) - via option 3 "Recognise only the scientific claim."

## Event Chain

Part of a chain of 3 events linked by triggering. Chain start: [The Voth Ultimatum](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.501.md) (`sth_voth_distant_origin.501`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Voth Ultimatum](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.501.md) (`sth_voth_distant_origin.501`)
- depth 1: [Custodianship Offered](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.510.md) (`sth_voth_distant_origin.510`)
- depth 1: [A Scientific Claim Only](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.511.md) (`sth_voth_distant_origin.511`) <- **this event**

## Flags set by this event

`sth_voth_reclamation_ultimatum_refused`, `sth_voth_scientific_claim_accepted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
