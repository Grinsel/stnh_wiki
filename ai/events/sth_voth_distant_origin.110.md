# Visitors from the Distant Origin

- **Type:** Event
- **ID:** `sth_voth_distant_origin.110`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.110](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.110)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** Visitors from the Distant Origin (text key `sth_voth_distant_origin.110.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `sth_GFX_evt_voth_origin_2` ([image](https://www.stnewhorizons.org/pictures/voth_origin_2.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Representatives of the \[From.GetName\] have requested controlled access to the biological and historical archives of \[FromFrom.GetName\]. Their claim is extraordinary: they believe this world is tied to the deepest strata of their own ancestral record.

If handled poorly, this encounter could harden into suspicion. If handled carefully, it could open an unprecedented scientific and diplomatic exchange.

**Condition** (this text is used if):

- Is Earth Or Ufp Story Empire: **yes**
- The source's source exists

## Description variant 2 of 2

Envoys from the \[From.GetName\] have requested controlled access to the biological and historical archives of \[FromFrom.GetName\]. They claim the world occupies a central place in a newly uncovered ancestral puzzle of great significance to their civilisation.

Their request is measured, but the implications are profound.

**Condition** (this text is used if):

- The source's source exists

## Trigger Conditions

The event can only fire if:

- **For any owned planet where:**
  - Has Carrier Flag: Sol Earth
- The source exists
- **Not:** Is the same as The source
- **The source:**
  - Is Voth Distant Origin Country: **yes**

## Options (4)

1. Permit a controlled scientific exchange.
2. Refuse access to our biological and historical archives.
3. Classify this encounter and monitor the Voth.
4. Offer formal diplomatic dialogue.

## Option 1 of 4: Permit a controlled scientific exchange.

Button text key: `sth_voth_distant_origin.110.a`

### Effects

- Set country flag *"sth_voth_earth_exchange_allowed"*
- Gain Society Research +200, Physics Research +100
- **The source:**
  - Set country flag *"sth_voth_earth_exchange_allowed"*
  - Set variable *"sth_voth_remembrance_pressure"* = 2
  - Set variable *"sth_voth_origin_truth_progress"* = 1

### Flags set

`sth_voth_earth_exchange_allowed`

## Option 2 of 4: Refuse access to our biological and historical archives.

Button text key: `sth_voth_distant_origin.110.b`

### Effects

- Set country flag *"sth_voth_earth_access_refused"*
- Gain Unity +100
- **The source:**
  - Set country flag *"sth_voth_earth_access_refused"*
  - Set variable *"sth_voth_reclamation_pressure"* = 2

### Flags set

`sth_voth_earth_access_refused`

## Option 3 of 4: Classify this encounter and monitor the Voth.

Button text key: `sth_voth_distant_origin.110.c`

### Effects

- Set country flag *"sth_voth_earth_encounter_classified"*
- Gain Influence +50, Unity +50
- **The source:**
  - Set country flag *"sth_voth_earth_encounter_classified"*
  - Set variable *"sth_voth_doctrine_pressure"* = 2

### Flags set

`sth_voth_earth_encounter_classified`

## Option 4 of 4: Offer formal diplomatic dialogue.

Button text key: `sth_voth_distant_origin.110.d`

### Effects

- Set country flag *"sth_voth_earth_dialogue_offered"*
- Gain Influence +50
- **The source:**
  - Set country flag *"sth_voth_earth_dialogue_offered"*
  - Set variable *"sth_voth_remembrance_pressure"* = 1
  - Set variable *"sth_voth_origin_truth_progress"* = 1

### Flags set

`sth_voth_earth_dialogue_offered`

## Flags set by this event

`sth_voth_earth_access_refused`, `sth_voth_earth_dialogue_offered`, `sth_voth_earth_encounter_classified`, `sth_voth_earth_exchange_allowed`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
