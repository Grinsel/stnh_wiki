# STH_technology.2020

- **Type:** Event
- **ID:** `STH_technology.2020`
- **Listed in:** [Events > STH_technology](https://www.stnewhorizons.org/ai/events/groups/sth-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2020](https://www.stnewhorizons.org/events.html?namespace=STH_technology&selectedEvent=STH_technology.2020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_technology` (faction: generic, category: misc, 97 events)
- **Title:** none (no event window title; named by its ID)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** Yes (no event window is shown to the player)
- **Fires only once:** No
- **Source file:** `STH_technology_events.txt`

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"decision_tech_advanced_warheads"* is set
- **Not:** Country flag *"decision_tech_specialization_weapon"* is set
- Has researched **Advanced Warhead Technologies**
- **Any one of:**
  - Uses Polaron Weapons: **yes**
  - Uses Quantum Resonance Weapons: **yes**
  - Uses Chroniton Weapons: **yes**
  - Uses Antiproton Weapons Borg: **yes**
  - Uses Photonic Torpedo: **yes**
  - Uses Plasma Torpedo: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Uses Polaron Weapons: **yes**
- **Then do:**
  - Sth Safe Give Tech Engineering Rocketry 1664: **yes**
- **Otherwise, if:**
  - Uses Quantum Resonance Weapons: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Harmonic Resonance Torpedo
    - Message: **no**
- **Otherwise, if:**
  - Uses Chroniton Weapons: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Temporal Weaponry
    - Message: **no**
- **Otherwise, if:**
  - Uses Antiproton Weapons Borg: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Magnetometric Guided Charge
    - Message: **no**
- **Otherwise, if:**
  - Uses Photonic Torpedo: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Anti-Matter Weaponry
    - Message: **no**
- **Otherwise, if:**
  - Uses Plasma Torpedo: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Plasma Torpedo
    - Message: **no**
- Set country flag *"decision_tech_advanced_warheads"*

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_three_month_tech_check`

## Flags set by this event

`decision_tech_advanced_warheads`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
