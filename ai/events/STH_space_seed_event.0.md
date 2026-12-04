# Unknown Vessel

- **Type:** Event
- **ID:** `STH_space_seed_event.0`
- **Listed in:** [Events > STH_space_seed_event](https://www.stnewhorizons.org/ai/events/groups/sth-space-seed-event.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.0](https://www.stnewhorizons.org/events.html?namespace=STH_space_seed_event&selectedEvent=STH_space_seed_event.0)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_space_seed_event` (faction: generic, category: anomaly, 39 events)
- **Title:** Unknown Vessel (text key `STH_space_seed_event.0.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Location scope:** `Root`
- **Picture:** `sth_GFX_evt_space_seed_1` ([image](https://www.stnewhorizons.org/pictures/spaceSeed1.webp))
- **Source file:** `STH_anomaly_spaceSeed.txt`

## Description

Unknown signal picked up by our satellites in orbit of Deneva Prime, it appears to share a signiture used by United Earth vessels from the late 20th century prior to the advent of warp drive.

Starfleet has tasked us with investigating and recovering this potential relic from Earth's past.

## Trigger Conditions

The event can only fire if:

- Country flag *"cold_storage_finished"* is set
- Is Tng Era: **no**
- Years passed: at least 117
- Country flag *"united_federation_of_planets"* is set
- **For any owned planet where:**
  - **The planet:**
    - Has Carrier Flag: Deneva Prime

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Galaxy Planet:**
  - **Where:**
    - **The planet:**
      - Has Carrier Flag: Space Seed
  - Remember this as target *"space_seed"*
- **Create Ambient Object:**
  - Type: SS Botany Bay
  - Location: Event Target:Space Seed
  - **Entity Offset:**
    - `min = 10`
    - `max = 20`
  - **Entity Offset Height:**
    - `min = 10`
    - `max = 15`
- **Last Created Ambient Object:**
  - Set Ambient Object Flag: Ss Botany Bay
- **Random Ambient Object:**
  - **Where:**
    - Has Ambient Object Flag: Ss Botany Bay
  - Remember this as target *"ss_botany_bay"*

## Options (2)

1. Leave it alone.
2. Send a ship to investigate.

## Option 1 of 2: Leave it alone.

Button text key: `STH_space_seed_event.0.a`

## Option 2 of 2: Send a ship to investigate.

Button text key: `STH_space_seed_event.0.b`

### Effects

- **Enable special project:**
  - Name: Relic from Earth's past
  - Location: Event Target:Space Seed

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

## Flags set by this event

`ss_botany_bay`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
