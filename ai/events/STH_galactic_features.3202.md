# Entry Refused

- **Type:** Event
- **ID:** `STH_galactic_features.3202`
- **Listed in:** [Events > STH_galactic_features](https://www.stnewhorizons.org/ai/events/groups/sth-galactic-features.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3202](https://www.stnewhorizons.org/events.html?namespace=STH_galactic_features&selectedEvent=STH_galactic_features.3202)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_galactic_features` (faction: generic, category: misc, 128 events)
- **Title:** Entry Refused (text key `STH_galactic_features.3202.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_party_reject` ([image](https://www.stnewhorizons.org/pictures/party_reject.webp))
- **Source file:** `STH_galactic_features_events.txt`

## Description

At arriving at the front door of the venue, \[party_leader_1.GetName\] is greated by a dower looking bouncer, who checks a list and shakes their head refusing access to the venue. Frustrated \[party_leader_1.GetName\] has no choice but to leave and complain about their treatment.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The leader:**
  - Set leader flag *"party_leader_1"*
  - Remember this as target *"party_leader_1"*
  - +100 Add Experience

## Options (1)

1. Invite another officer.

## Option 1 of 1: Invite another officer.

Button text key: `STH_galactic_features.3201.a`

### Effects

- **The leader:**
  - Remove leader flag *"party_leader_1"*
  - **Add Timed Trait:**
    - Trait: Stressed
    - `days = 360`
  - -20 Add Experience

## Flags set by this event

`party_leader_1`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
