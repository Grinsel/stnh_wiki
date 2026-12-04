# The right to work

- **Type:** Event
- **ID:** `STH_holo.51`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.51](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.51)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** The right to work (text key `STH_holo.51.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holo_revolution_1` ([image](https://www.stnewhorizons.org/pictures/holo_revolution_1.webp))
- **Source file:** `STH_holo_events.txt`

## Description

News in from the surface of \[holo_revolution_planet.GetName\], it seems a rare defect in one of the commissioned holos who is refusing to toil in the fields and would rather perform opera! These holos are designed to fill specific functions, but code corruptions can happen. Once again our engineers are asking us to send the unit back to them for investigation.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 170
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 60
- Has adopted tradition **The Hologram**
- Has adopted tradition **The Artisan**
- Has adopted tradition **The Workforce Program**
- **None of these:**
  - Country flag *"holo_revolution_2"* is set
  - Country flag *"holo_revolution_cooldown"* is set
- **None of these:**
  - Has ascension perk **Photons be Free**
  - Country flag *"ap_holographical_freedom"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"holo_revolution_cooldown"* (2000 days)
- **Pick a random owned planet:**
  - **Where:**
    - **Any Owned Pop Group:**
      - Species class is **Hologram**
  - Remember this as target *"holo_revolution_planet"*
  - **The planet:**
    - Set planet flag *"holo_revolution_planet"* (3 days)

## Options (3)

1. We have no use for this holo.
2. Find an alternative.
3. Return the holo to the factory.

## Option 1 of 3: We have no use for this holo.

Button text key: `STH_holo.51.a`

### Effects

- Set country flag *"holo_revolution_2"*
- Set country flag *"holo_revolution_2_terminated"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Holo Revolution Planet
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Hologram**
    - Kill Single Pop: **yes**

### Flags set

`holo_revolution_2`, `holo_revolution_2_terminated`

## Option 2 of 3: Find an alternative.

Button text key: `STH_holo.51.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 50

### Effects

- Set country flag *"holo_revolution_2"*
- Set country flag *"holo_revolution_2_spare"*
- Small Fixed Influence Cost: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Holo Revolution Planet
  - Apply modifier **"Minor Unease over Holograms"** for 360 days

### Flags set

`holo_revolution_2`, `holo_revolution_2_spare`

## Option 3 of 3: Return the holo to the factory.

Button text key: `STH_holo.51.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 500

### Effects

- Set country flag *"holo_revolution_2"*
- Set country flag *"holo_revolution_2_reprogram"*
- Colossal Fixed Influence Cost: **yes**

### Flags set

`holo_revolution_2`, `holo_revolution_2_reprogram`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Flags set by this event

`holo_revolution_2`, `holo_revolution_2_reprogram`, `holo_revolution_2_spare`, `holo_revolution_2_terminated`, `holo_revolution_cooldown`, `holo_revolution_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
