# Bushwhacked!

- **Type:** Event
- **ID:** `ancrel.15006`
- **Listed in:** [Events > ancrel](https://www.stnewhorizons.org/ai/events/groups/ancrel.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.15006](https://www.stnewhorizons.org/events.html?namespace=ancrel&selectedEvent=ancrel.15006)

## Properties

- **Event type:** Fleet (`fleet_event`)
- **Namespace:** `ancrel` (faction: generic, category: misc, 40 events)
- **Title:** Bushwhacked! (text key `ancrel.15006.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_alien_cavemen` ([image](https://www.stnewhorizons.org/pictures/alien_cavemen.webp))
- **Source file:** `ancient_relics_random_site_events.txt`

## Description

Emergency transmission from the science team on \[From.Planet.GetName\]! Their rough foray into the jungle appears to have badly angered some of the local fauna.

Over the course of several nights, the team sighted fleeting shadows, half-glimpsed between the underbrush. Then, on the eve of the full moon, a troop of simian-like creatures descended on the expedition, howling and brandishing sticks. Given our technological advantage, these raiders were quickly driven back into the trees, but not before they had made off with several members of the team. We are told the dense foliage did little to muffle the screams.

Despite the danger, scientist \[Root.GetLeaderName\] has vowed to continue the expedition.

## Trigger Conditions

The event can only fire if:

- **Owner Species:**
  - Is Robotic: **no**
  - Is Lithoid: **no**

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source's source:**
  - Set Site Progress Locked: **yes**

## Options (1)

1. Concerning.

## Option 1 of 1: Concerning.

Button text key: `ancrel.15006.a`

### Effects

- **The leader:**
  - +100 Add Experience
  - Gain trait: **Stubborn**
- **The source's source:**
  - -2 Add Stage Clues

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source's source:**
  - Set Site Progress Locked: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
