# An important question

- **Type:** Event
- **ID:** `STH_holo.50`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.50](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.50)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** An important question (text key `STH_holo.50.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck3` ([image](https://www.stnewhorizons.org/pictures/holodeck3.webp))
- **Source file:** `STH_holo_events.txt`

## Description

We've had reports of a strange conversation that has taken place within the capital city on \[holo_revolution_planet.GetName\] a local farmer has reported that one of his holo-units stopped working to repeatedly ask the question 'am I alive, sir?' The engineers who investigated the programming of holo believe this to be a simple malfunction, but given the investment from \[Root.GetName\] they have asked that we make the final decision.

## Trigger Conditions

The event can only fire if:

- **Any one of:**
  - **All of:**
    - Has Tng Era Scenario: **no**
    - Years passed: more than 150
  - **All of:**
    - Has Tng Era Scenario: **yes**
    - Years passed: more than 50
- Has adopted tradition **The Workforce Program**
- **None of these:**
  - Country flag *"holo_revolution_1"* is set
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

1. Permanently deactivate the Unit.
2. Return the unit to action.
3. Reprogram the Holo.

## Option 1 of 3: Permanently deactivate the Unit.

Button text key: `STH_holo.50.a`

### Effects

- Set country flag *"holo_revolution_1"*
- Set country flag *"holo_revolution_1_terminated"*
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Holo Revolution Planet
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Hologram**
    - Kill Single Pop: **yes**

### Flags set

`holo_revolution_1`, `holo_revolution_1_terminated`

## Option 2 of 3: Return the unit to action.

Button text key: `STH_holo.50.b`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Influence
  - Value: at least 50

### Effects

- Set country flag *"holo_revolution_1"*
- Set country flag *"holo_revolution_1_spare"*
- Small Fixed Influence Cost: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Holo Revolution Planet
  - Apply modifier **"Minor Unease over Holograms"** for 360 days

### Flags set

`holo_revolution_1`, `holo_revolution_1_spare`

## Option 3 of 3: Reprogram the Holo.

Button text key: `STH_holo.50.c`

### Requires

The option can only be picked if:

- **Resource Stockpile Compare:**
  - Resource: Energy Credits
  - Value: at least 500

### Effects

- Set country flag *"holo_revolution_1"*
- Set country flag *"holo_revolution_1_reprogram"*
- Large Fixed Energy Cost: **yes**

### Flags set

`holo_revolution_1`, `holo_revolution_1_reprogram`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_five_year_pulse_country`

## Flags set by this event

`holo_revolution_1`, `holo_revolution_1_reprogram`, `holo_revolution_1_spare`, `holo_revolution_1_terminated`, `holo_revolution_cooldown`, `holo_revolution_planet`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
