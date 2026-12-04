# The Cradle Already Held

- **Type:** Event
- **ID:** `sth_voth_distant_origin.570`
- **Listed in:** [Events > sth_voth_distant_origin](https://www.stnewhorizons.org/ai/events/groups/sth-voth-distant-origin.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.570](https://www.stnewhorizons.org/events.html?namespace=sth_voth_distant_origin&selectedEvent=sth_voth_distant_origin.570)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `sth_voth_distant_origin` (faction: generic, category: misc, 41 events)
- **Title:** The Cradle Already Held (text key `sth_voth_distant_origin.570.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_voth_origin` ([image](https://www.stnewhorizons.org/pictures/voth_origin.webp))
- **Source file:** `STH_voth_distant_origin_events.txt`

## Description

The final meaning of the Distant Origin settles over the Ministry with unusual force. The cradle that might have sparked a distant crusade is already within Voth custody. Earth does not lie beyond the Great Journey. It lies beneath our stewardship already.

What once seemed like a question of recovery now becomes a question of interpretation: whether this moment is to be marked as completion, sanctification, or disciplined study.

## Trigger Conditions

The event can only fire if:

- Is Voth Distant Origin Country: **yes**
- Country flag *"sth_voth_already_held_cradle_resolved"* is set
- Country flag *"sth_voth_cradle_reclaimed"* is set

## Options (3)

1. Then the Great Journey has already reached its origin.
2. Let the Ministry sanctify Earth as the recovered cradle.
3. Study the cradle before declaring victory.

## Option 1 of 3: Then the Great Journey has already reached its origin.

Button text key: `sth_voth_distant_origin.570.a`

### Effects

- Remove country flag *"sth_voth_cradle_sanctified"*
- Remove country flag *"sth_voth_cradle_study_mandate"*
- Remove modifier **"Already Holds the Cradle"**
- Remove modifier **"Sanctified Cradle"**
- Remove modifier **"Cradle Study Mandate"**
- Apply modifier **"Already Holds the Cradle"** for -1 days
- Gain Unity +150

## Option 2 of 3: Let the Ministry sanctify Earth as the recovered cradle.

Button text key: `sth_voth_distant_origin.570.b`

### Effects

- Set country flag *"sth_voth_cradle_sanctified"*
- Remove country flag *"sth_voth_cradle_study_mandate"*
- Remove modifier **"Already Holds the Cradle"**
- Remove modifier **"Sanctified Cradle"**
- Remove modifier **"Cradle Study Mandate"**
- Apply modifier **"Already Holds the Cradle"** for -1 days
- Gain Unity +200

### Flags set

`sth_voth_cradle_sanctified`

## Option 3 of 3: Study the cradle before declaring victory.

Button text key: `sth_voth_distant_origin.570.c`

### Effects

- Set country flag *"sth_voth_cradle_study_mandate"*
- Remove country flag *"sth_voth_cradle_sanctified"*
- Remove modifier **"Already Holds the Cradle"**
- Remove modifier **"Sanctified Cradle"**
- Remove modifier **"Cradle Study Mandate"**
- Apply modifier **"Already Holds the Cradle"** for -1 days
- Gain Society Research +300, Unity +100

### Flags set

`sth_voth_cradle_study_mandate`

## Flags set by this event

`sth_voth_cradle_sanctified`, `sth_voth_cradle_study_mandate`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
