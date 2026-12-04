# Fungal Zombies

- **Type:** Event
- **ID:** `ancrel.8305`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8305](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8305)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Fungal Zombies (text key `ancrel.8300.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_alien_nature` ([image](https://www.stnewhorizons.org/pictures/alien_nature.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

The expedition carried out by our \[Root.Owner.GetArchaeologistPlural\] on \[From.Planet.GetName\] has disturbed the decaying husks of some local wildlife, which seem now to be under the sway of parasitic fungi. These fungal zombies immediately began assaulting us, apparently drawn to sources of water in our camp and inside our very bodies.

The zombies managed to kill several \[Root.Owner.GetArchaeologistPlural\] before they could be stopped by \[Root.GetLeaderName\] Their desiccated corpses fell to pieces when we tried to recover them.

## Trigger Conditions

The event can only fire if:

- **None of these:**
  - **Owner Species:**
    - Is Robotic: **yes**
  - **Owner Species:**
    - Is Lithoid: **yes**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. This will cause delays.

## Option 1 of 1: This will cause delays.

Button text key: `site_delay`

### Effects

- **The source's source:**
  - -1 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
