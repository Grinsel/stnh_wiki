# Holographic Breakthrough

- **Type:** Event
- **ID:** `STH_holo.1`
- **Listed in:** [Events > STH_holo](https://www.stnewhorizons.org/ai/events/groups/sth-holo.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.1](https://www.stnewhorizons.org/events.html?namespace=STH_holo&selectedEvent=STH_holo.1)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_holo` (faction: generic, category: misc, 19 events)
- **Title:** Holographic Breakthrough (text key `STH_holo.1.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_holodeck3` ([image](https://www.stnewhorizons.org/pictures/holodeck3.webp))
- **Source file:** `STH_holo_events.txt`

## Description

The combined skill of some of our best scientists and engineers have made an outstanding breakthrough in Holographic Technology. For years we have been able to bend photons to our will to project static images and messages across the stars, but for the first time we have been able to create a stable holo-matrix capable of running a program off the back of a database.

The ability to create a holographic workforce is now within our grasp and with each breakthrough in holo-technology we should be able to extend the capabilities of these holograms and extend the roles they play in society.

## Trigger Conditions

The event can only fire if:

- Uses Holographic Technology: **yes**
- Has Active Tradition: Tr Holographic Adopt OR Has adopted tradition **Tr Holographic Adopt**
- **Not:** Country flag *"hologram_path_started"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Ensure Hologram Species Exist: **yes**

## Options (1)

1. Continue the research.

## Option 1 of 1: Continue the research.

Button text key: `STH_holo.1.a`

### Effects

- **Give Technology:**
  - Tech: Holomatrix Research
  - Message: **no**
- Set country flag *"hologram_path_started"*
- **Give Technology:**
  - Tech: Basic Holographic Design
  - Message: **no**
- **The capital planet:**
  - **Create Pop Group:**
    - Species: Event Target:HolographicSpecies
  - **Random Owned Pop Group:**
    - **Where:**
      - Species class is **Hologram**
    - **Set Citizenship Type:**
      - Empire: Root
      - Type: Residence
      - Cooldown: **no**
    - **Set Military Service Type:**
      - Empire: Root
      - Type: Soldiers Only
      - Cooldown: **no**

### Flags set

`hologram_path_started`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tradition_picked`

## Flags set by this event

`hologram_path_started`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
