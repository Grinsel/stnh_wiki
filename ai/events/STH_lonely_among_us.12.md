# Strange communication received using old codes

- **Type:** Event
- **ID:** `STH_lonely_among_us.12`
- **Listed in:** [Events > STH_lonely_among_us](https://www.stnewhorizons.org/ai/events/groups/sth-lonely-among-us.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.12](https://www.stnewhorizons.org/events.html?namespace=STH_lonely_among_us&selectedEvent=STH_lonely_among_us.12)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_lonely_among_us` (faction: generic, category: anomaly, 15 events)
- **Title:** Strange communication received using old codes (text key `STH_lonely_among_us.12.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_starMap` ([image](https://www.stnewhorizons.org/pictures/starMap.webp))
- **Source file:** `STH_anomaly_lonely_among_us.txt`

## Description

We have received a message originating somewhere in \[lonely_leader_pick_up.Solar_System.GetName\] system using some of our decades-old communication codes. The message itself is a little vague, but it says that one of our former leaders has returned from exploring the galaxy and awaits to be picked up on board a derelict freighter ship having enough food and supplies for over a year.

## Trigger Conditions

The event can only fire if:

- Country flag *"lonely_among_us_leader_exile"* is set
- **Not:** Country flag *"STH_lonely_among_us_exiled_leader"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Planet Within Border:**
  - **Where:**
    - **The star system:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the same as The root scope -> The capital planet
  - Remember this as target *"lonely_leader_pick_up"*

## Options (1)

1. Launch a rescue mission.

## Option 1 of 1: Launch a rescue mission.

Button text key: `STH_lonely_among_us.12.a`

### Effects

- **Enable special project:**
  - Name: Rescue mission for a long lost leader
  - Owner: Root
  - Location: Event Target:Lonely Leader Pick Up

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_bi_yearly_pulse_country`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
