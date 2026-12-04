# Fungal Zombies

- **Type:** Event
- **ID:** `ancrel.8315`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8315](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.8315)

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

The zombies have been contained for now, but there is no way past them. Perhaps we can lure them out with a sufficiently vast amount of water.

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

## Options (2)

1. Do it.
2. Find a way around.

## Option 1 of 2: Do it.

Button text key: `ancrel.8315.a`

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Food
    - Value: at least 100

### Effects

- **The owner:**
  - Small Fixed Food Cost: **yes**
- **The source's source:**
  - +3 Add Stage Clues

## Option 2 of 2: Find a way around.

Button text key: `ancrel.8315.b`

### Effects

- **The source's source:**
  - -2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
