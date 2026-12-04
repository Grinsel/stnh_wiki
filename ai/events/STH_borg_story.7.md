# Drone Rebellion Spreading

- **Type:** Event
- **ID:** `STH_borg_story.7`
- **Listed in:** [Events > STH_borg_story](https://www.stnewhorizons.org/ai/events/groups/sth-borg-story.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.7](https://www.stnewhorizons.org/events.html?namespace=STH_borg_story&selectedEvent=STH_borg_story.7)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_borg_story` (faction: borg, category: story, 102 events)
- **Title:** Drone Rebellion Spreading (text key `STH_borg_story.7.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_borgUnicomplex1` ([image](https://www.stnewhorizons.org/pictures/borgUnicomplex1.webp))
- **Source file:** `STH_borg_story_events.txt`

## Description

As our operation to quell the rebellious drones drags on, we have become aware of additional pockets of individuality that have taken root in nodes across the Collective. Resource storage units in multiple spatial grids have been lost. Analysis indicates a 98.995% probability that these resources are now under the control of \[borgRebelCountry.GetName\]. Increase priority of security subcommands in all critical unimatrix grids.

## Trigger Conditions

The event can only fire if:

- Country flag *"the_borg_collective"* is set
- Target "borgRebelCountry" exists
- Is at war with Target "borgRebelCountry"
- **Not:** Country flag *"recent_borg_rebellion_boost"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"recent_borg_rebellion_boost"* (360 days)
- Gain Energy Credits -500, Minerals -500, Supplies -250, Dilithium -125
- **The capital planet:**
  - **The star system:**
    - Remember this as target *"homeSystem"*
- **For every owned planet:**
  - **Where:**
    - **The star system:**
      - **Not:** Is the same as Target "homeSystem"
  - **Randomly choose one of:**
    - **15:**
      - **Repeat while:**
        - Count: Root.Base Rebel Strength
        - **Create a new army:**
          - Owner: Event Target:BorgRebelCountry
          - Species: Owner Species
          - Type: Rebel Slave Company
      - **Every Owned Pop Group:**
        - **The planet:**
          - **Create a new army:**
            - Owner: Event Target:BorgRebelCountry
            - Species: Owner Species
            - Type: Rebel Slave Company
    - **85:**
- **Target "borgRebelCountry":**
  - Apply modifier **"Rebel Borg Supply Cache"** for 400 days
  - Apply modifier **"The Borg Rebels"** for 400 days

## Options (1)

1. Operational focus shift to new parameters!

## Option 1 of 1: Operational focus shift to new parameters!

Button text key: `BORG_DISASTER`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_yearly_pulse_country`

## Flags set by this event

`recent_borg_rebellion_boost`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
