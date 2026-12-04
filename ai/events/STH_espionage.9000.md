# Intelligence Briefing

- **Type:** Event
- **ID:** `STH_espionage.9000`
- **Listed in:** [Events > STH_espionage](https://www.stnewhorizons.org/ai/events/groups/sth-espionage.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.9000](https://www.stnewhorizons.org/events.html?namespace=STH_espionage&selectedEvent=STH_espionage.9000)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_espionage` (faction: generic, category: misc, 10 events)
- **Title:** Intelligence Briefing (text key `STH_espionage.9000.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starfleetIntel` ([image](https://www.stnewhorizons.org/pictures/starfleetIntel.webp))
- **Source file:** `STH_espionage.txt`

## Description (3 variants)

The event text has 3 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 3

A Section 31 cell has delivered a sealed threat assessment through unofficial Starfleet channels. The operation leaves few records, but its conclusions are already reshaping our security posture.

**Condition** (this text is used if):

- Has policy: *"fed_section_31_policy"*

## Description variant 2 of 3

The Tal Shiar has completed a major security sweep across military, diplomatic, and civilian institutions. The results are disturbing, useful, and very Romulan.

**Condition** (this text is used if):

- Has policy: *"tal_shiar_espionage_3"* OR Has policy: *"tal_shiar_espionage_zhatvash"*

## Description variant 3 of 3

The Obsidian Order has activated a deep asset network built over years of careful pressure and deniable favours. For now, Cardassia sees further than its rivals suspect.

**Condition** (this text is used if):

- Has policy: *"obsidian_espionage_3"* OR Has policy: *"obsidian_espionage_4"*

## Trigger Conditions

The event can only fire if:

- Has policy: *"fed_section_31_policy"* OR Has policy: *"tal_shiar_espionage_3"* OR Has policy: *"tal_shiar_espionage_zhatvash"* OR Has policy: *"obsidian_espionage_3"* OR Has policy: *"obsidian_espionage_4"*
- **Not:** Country flag *"sth_major_intelligence_intervention_recent"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"sth_major_intelligence_intervention_recent"* (720 days)
- **If the following is true:**
  - Has policy: *"fed_section_31_policy"*
- **Then do:**
  - Apply modifier **"Section 31 Emergency Intervention"** for 720 days
- **If the following is true:**
  - Has policy: *"tal_shiar_espionage_3"* OR Has policy: *"tal_shiar_espionage_zhatvash"*
- **Then do:**
  - Apply modifier **"Tal Shiar Security Sweep"** for 720 days
- **If the following is true:**
  - Has policy: *"obsidian_espionage_3"* OR Has policy: *"obsidian_espionage_4"*
- **Then do:**
  - Apply modifier **"Obsidian Order Deep Asset Network"** for 720 days
- **If the following is true:**
  - Is at war
- **Then do:**
  - Apply modifier **"Covert Wartime Intelligence"** for 360 days
- **If the following is true:**
  - **For any rival where:**
    - *Always*
- **Then do:**
  - Apply modifier **"Priority Target Dossiers"** for 720 days

## Options (1)

1. Interesting.

## Option 1 of 1: Interesting.

Button text key: `INTERESTING`

## Flags set by this event

`sth_major_intelligence_intervention_recent`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
