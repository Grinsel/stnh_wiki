# The Distant Origin Accord

- **Type:** Event
- **ID:** `sth_voth_distant_origin.321`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.321](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.321)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Distant Origin Accord (text key `sth_voth_distant_origin.321.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

Envoys from the \[From.GetName\] seek a formal framework for scientific and historical cooperation concerning \[FromFrom.GetName\]. They are not making a demand, but a request: shared research, controlled access, and a chance to shape the meaning of this revelation together.

## Trigger Conditions

The event can only fire if:

- **For any owned planet where:**
  - Has Carrier Flag: Sol Earth
- The source exists
- **Not:** Is the same as The source
- **The source:**
  - Is Voth Distant Origin Country: **yes**
  - Country flag *"sth_voth_path_remembrance"* is set
  - Country flag *"sth_voth_requested_distant_origin_accord"* is set

## Options (4)

1. Approve a joint scientific accord.
2. Permit limited archaeological access only.
3. Refuse further Voth access.
4. Prepare for War.

## Option 1 of 4: Approve a joint scientific accord.

Button text key: `sth_voth_distant_origin.321.a`

### Effects

- Set country flag *"sth_voth_distant_origin_accord_approved"*
- Gain Society Research +200, Physics Research +150, Unity +100
- Apply opinion modifier *"opinion_medium_boost"* towards The source
- **The source:**
  - Set country flag *"sth_voth_distant_origin_accord_approved"*
  - Gain Society Research +200, Physics Research +150, Unity +100
  - Apply opinion modifier *"opinion_medium_boost"* towards The root scope
  - Trigger event [sth_voth_distant_origin.330](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.330.md) after 45 days

### Triggers events

- [Children of the Distant Origin](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.330.md) (`sth_voth_distant_origin.330`)

### Flags set

`sth_voth_distant_origin_accord_approved`

## Option 2 of 4: Permit limited archaeological access only.

Button text key: `sth_voth_distant_origin.321.b`

### Effects

- Set country flag *"sth_voth_limited_earth_access"*
- Gain Society Research +100, Unity +75
- Apply opinion modifier *"opinion_small_boost"* towards The source
- **The source:**
  - Set country flag *"sth_voth_limited_earth_access"*
  - Gain Society Research +125, Unity +75
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope
  - Trigger event [sth_voth_distant_origin.331](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) after 45 days

### Triggers events

- [A Measured Exchange](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) (`sth_voth_distant_origin.331`)

### Flags set

`sth_voth_limited_earth_access`

## Option 3 of 4: Refuse further Voth access.

Button text key: `sth_voth_distant_origin.321.c`

### Effects

- Set country flag *"sth_voth_distant_origin_accord_refused"*
- Gain Unity +150, Influence +50
- **The source:**
  - Set country flag *"sth_voth_distant_origin_accord_refused"*
  - Set variable *"sth_voth_reclamation_pressure"* = 1
  - Trigger event [sth_voth_distant_origin.332](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.332.md) after 45 days

### Triggers events

- [sth_voth_distant_origin.332.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.332.md) (`sth_voth_distant_origin.332`)

### Flags set

`sth_voth_distant_origin_accord_refused`

## Option 4 of 4: Prepare for War.

Button text key: `STH_galactic_war.27.a`

### Effects

- Set country flag *"sth_voth_earth_controls_narrative"*
- Gain Influence +100, Unity +100
- Apply opinion modifier *"opinion_small_boost"* towards The source
- **The source:**
  - Set country flag *"sth_voth_earth_controls_narrative"*
  - Set variable *"sth_voth_remembrance_pressure"* = 1
  - Set variable *"sth_voth_doctrine_pressure"* = 1
  - Gain Society Research +100, Unity +50
  - Apply opinion modifier *"opinion_small_boost"* towards The root scope
  - Trigger event [sth_voth_distant_origin.331](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) after 45 days

### Triggers events

- [A Measured Exchange](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) (`sth_voth_distant_origin.331`)

### Flags set

`sth_voth_earth_controls_narrative`

## Triggered By (1)

Events that fire this event:

- [Envoys to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.320.md) (`sth_voth_distant_origin.320`) - via option 1 "Request a formal scientific exchange."

## Triggers (3)

Events this event fires:

- [Children of the Distant Origin](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.330.md) (`sth_voth_distant_origin.330`) - from option 1
- [A Measured Exchange](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) (`sth_voth_distant_origin.331`) - from option 2, option 4
- [sth_voth_distant_origin.332.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.332.md) (`sth_voth_distant_origin.332`) - from option 3

## Event Chain

Part of a chain of 8 events linked by triggering. Chain start: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`); this event is at depth 4.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [The Great Remembering](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.300.md) (`sth_voth_distant_origin.300`)
- depth 1: [The Distant Origin Institute](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.310.md) (`sth_voth_distant_origin.310`)
- depth 2: [`sth_voth_distant_origin.319`](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.319.md)
- depth 3: [Envoys to the Cradle](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.320.md) (`sth_voth_distant_origin.320`)
- depth 4: [The Distant Origin Accord](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.321.md) (`sth_voth_distant_origin.321`) <- **this event**
- depth 5: [Children of the Distant Origin](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.330.md) (`sth_voth_distant_origin.330`)
- depth 5: [A Measured Exchange](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.331.md) (`sth_voth_distant_origin.331`)
- depth 5: [sth_voth_distant_origin.332.name](https://www.stnewhorizons.org/ai/events/sth_voth_distant_origin.332.md) (`sth_voth_distant_origin.332`)

## Flags set by this event

`sth_voth_distant_origin_accord_approved`, `sth_voth_distant_origin_accord_refused`, `sth_voth_earth_controls_narrative`, `sth_voth_limited_earth_access`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
