# The Horizon Signal

- **Type:** Event
- **ID:** `STH_lembatta.310`
- **Listed in:** [Events > STH_lembatta](https://www.stnewhorizons.org/ai/events/groups/sth-lembatta.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.310](https://www.stnewhorizons.org/events.html?namespace=STH_lembatta&selectedEvent=STH_lembatta.310)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lembatta` (faction: generic, category: misc, 59 events)
- **Title:** The Horizon Signal (text key `STH_lembatta.310.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_lembatta_cluster2` ([image](https://www.stnewhorizons.org/pictures/Lembatta_Cluster2.webp))
- **Source file:** `STH_lembatta_events.txt`

## Description (4 variants)

The event text has 4 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 4

Five years after the Accord Field Office opened, its long-baseline sensors isolate a faint subspace bearing beyond the old red lanes. The signature uses a variation of the Acheron emergency code, but its destination lies outside every chart recovered at Lembatta. Federation scholars request a transparent investigation, while Klingon observers warn that releasing the route could invite a contest for whatever survived there.

**Condition** (this text is used if):

- Country flag *"lembatta_horizon_federation_interest"* is set
- Country flag *"lembatta_horizon_klingon_interest"* is set

## Description variant 2 of 4

Five years after the Accord Field Office opened, its long-baseline sensors isolate a faint subspace bearing beyond the old red lanes. The signature uses a variation of the Acheron emergency code, but its destination lies outside every chart recovered at Lembatta. Federation scholars ask that the data be shared openly so any future expedition begins as a scientific mission rather than a territorial claim.

**Condition** (this text is used if):

- Country flag *"lembatta_horizon_federation_interest"* is set
- **Not:** Country flag *"lembatta_horizon_klingon_interest"* is set

## Description variant 3 of 4

Five years after the Accord Field Office opened, its long-baseline sensors isolate a faint subspace bearing beyond the old red lanes. The signature uses a variation of the Acheron emergency code, but its destination lies outside every chart recovered at Lembatta. Klingon observers warn that the route may conceal strategically valuable ruins and urge caution before the information spreads beyond the Accord's custodians.

**Condition** (this text is used if):

- Country flag *"lembatta_horizon_klingon_interest"* is set
- **Not:** Country flag *"lembatta_horizon_federation_interest"* is set

## Description variant 4 of 4

Five years after the Accord Field Office opened, its long-baseline sensors isolate a faint subspace bearing beyond the old red lanes. The signature uses a variation of the Acheron emergency code, but its destination lies outside every chart recovered at Lembatta. It is not an emergency and demands no immediate response, but it is a credible lead for a future voyage of discovery.

**Condition** (this text is used if):

- **None of the following:**
  - Country flag *"lembatta_horizon_federation_interest"* is set OR Country flag *"lembatta_horizon_klingon_interest"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remove country flag *"lembatta_horizon_federation_interest"*
- Remove country flag *"lembatta_horizon_klingon_interest"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"united_federation_of_planets"* is set
- **Then do:**
  - Set country flag *"lembatta_horizon_federation_interest"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"klingon_empire"* is set
- **Then do:**
  - Set country flag *"lembatta_horizon_klingon_interest"*
- Trigger event [STH_lembatta.319](https://www.stnewhorizons.org/ai/events/STH_lembatta.319.md) after 1 days

## Options (2)

1. Log and share the lead for future exploration.
2. Classify the coordinates until a later expedition is ready.

## Option 1 of 2: Log and share the lead for future exploration.

Button text key: `STH_lembatta.310.share`

### Effects

- Set country flag *"lembatta_horizon_lead"*
- Set country flag *"lembatta_horizon_lead_shared"*
- Small Scaling Unity Reward: **yes**

### Flags set

`lembatta_horizon_lead`, `lembatta_horizon_lead_shared`

## Option 2 of 2: Classify the coordinates until a later expedition is ready.

Button text key: `STH_lembatta.310.classify`

### Effects

- Set country flag *"lembatta_horizon_lead"*
- Set country flag *"lembatta_horizon_lead_classified"*
- Small Artifacts Reward: **yes**

### Flags set

`lembatta_horizon_lead`, `lembatta_horizon_lead_classified`

## Triggers (1)

Events this event fires:

- [Accord Patrol Requested](https://www.stnewhorizons.org/ai/events/STH_lembatta.319.md) (`STH_lembatta.319`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [The Horizon Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.310.md) (`STH_lembatta.310`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Horizon Signal](https://www.stnewhorizons.org/ai/events/STH_lembatta.310.md) (`STH_lembatta.310`) <- **this event**
- depth 1: [Accord Patrol Requested](https://www.stnewhorizons.org/ai/events/STH_lembatta.319.md) (`STH_lembatta.319`)

## Flags set by this event

`lembatta_horizon_federation_interest`, `lembatta_horizon_klingon_interest`, `lembatta_horizon_lead`, `lembatta_horizon_lead_classified`, `lembatta_horizon_lead_shared`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
