# Failure

- **Type:** Event
- **ID:** `anomaly_failure.2670`
- **Listed in:** [Events > anomaly_failure](https://www.stnewhorizons.org/ai/events/groups/anomaly-failure.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.2670](https://www.stnewhorizons.org/events.html?namespace=anomaly_failure&selectedEvent=anomaly_failure.2670)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `anomaly_failure` (faction: generic, category: anomaly, 13 events)
- **Title:** Failure (text key `DISC_FAILURE`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `fromfrom`
- **Picture:** `sth_GFX_evt_mining_station` ([image](https://www.stnewhorizons.org/pictures/mining_station.webp))
- **Source file:** `failures.txt`

## Description

It appears as if the \[Root.GetName\]'s enthusiastic probing of the old construct's systems has, quite literally, backfired.

Before the ancient circuits finally fried, the \[Root.GetName\] managed to remotely activate the orbital station's positional thrusters - promptly knocking it out of its gentle orbit and into the star's gravity well. The mission's unfortunate outcome has had a profound impact on the ship's commander, \[Root.GetLeaderName\], who has grown from the experience.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The star system:**
  - **Random System Ambient Object:**
    - **Where:**
      - Has Ambient Object Flag: Manufactory
    - Destroy Ambient Object: This
  - **Random System Planet:**
    - **Where:**
      - Is Star: **yes**
    - Remember this as target *"thestar"*
- **Create a new country:**
  - Name:
  - Type: Ambient
- **The newly created country:**
  - **Create a new fleet:**
    - Name:
    - **Effect:**
      - Transfer ownership to: The previous scope
      - **Create a new ship:**
        - Name:
        - Design: NAME Abandoned Manufactory
      - **Set Location:**
        - **Target:** fromfrom
        - +10 Distance
        - Angle:
      - Set Fleet Stance: Passive
      - Set Aggro Range Measure From: Self
      - +0 Set Aggro Range
      - **Queue Actions:**
        - Move To: Event Target:Thestar
        - **Effect:**
          - Id: Manufactory.1.SunTest
          - Destroy Fleet: This

## Options (1)

1. \[Root.GetLeaderName\]... launched it into the sun?

## Option 1 of 1: \[Root.GetLeaderName\]... launched it into the sun?

Button text key: `anomaly_failure.2670.a`

**Tooltip:** *The Ancient Manufactory is destroyed.* (key `anomaly_failure.2670.a.tooltip`)

### Effects

- **The leader:**
  - Gain trait: **Expertise: Computing**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
