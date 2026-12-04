# Interphase Cloaking

- **Type:** Event
- **ID:** `STH_dangerous_technology.20`
- **Listed in:** [Events > STH_dangerous_technology](https://www.stnewhorizons.org/ai/events/groups/sth-dangerous-technology.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.20](https://www.stnewhorizons.org/events.html?namespace=STH_dangerous_technology&selectedEvent=STH_dangerous_technology.20)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_dangerous_technology` (faction: generic, category: misc, 14 events)
- **Title:** Interphase Cloaking (text key `STH_dangerous_technology.20.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `event_target:distressinterphaseLocation`
- **Picture:** `sth_GFX_evt_spaceBackground` ([image](https://www.stnewhorizons.org/pictures/spaceBackground.webp))
- **Source file:** `STH_dangerous_technology.txt`

## Description

The invention of the Interphase Cloaking device is a step forward in advanced cloaking technology, offering the ability to phase through solid objects.

Whilst the theory is sound, real world applications of the technology must be undertaken first to fully ascertain the value of the cloak before it goes into full production. Without testing the device fully onboard a vessel, problems may occur when utilised on regular warships.

## Trigger Conditions

The event can only fire if:

- Years passed: more than 1
- Has Normal Events: **yes**
- Is a normal country
- Last Increased Tech: Interphase Cloaking OR Last Increased Tech: Interphase Cloaking

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Planet Within Border:**
  - **Where:**
    - **The star system:**
      - **None of the following:**
        - **Any System Planet:**
          - Is the same as The root scope -> The capital planet
    - Is not a colony
    - Is Star: **no**
  - Remember this as target *"distressinterphaseLocation"*

## Options (2)

1. Begin a field test.
2. We do not need testing.

## Option 1 of 2: Begin a field test.

Button text key: `STH_dangerous_technology.20.a`

### Effects

- **Enable special project:**
  - Name: Interphase Field Test
  - Owner: Root
  - Location: Event Target:DistressinterphaseLocation

## Option 2 of 2: We do not need testing.

Button text key: `STH_dangerous_technology.20.b`

### Effects

- Small Fixed Unity Cost: **yes**
- Apply modifier **"Interphase Errors"** for 20 years
- Set country flag *"interphase_regected"*

### Flags set

`interphase_regected`

## Triggered by On-Actions

The game fires this event from these on_action hooks (game situations such as game start, monthly pulse or war declared):

- `on_tech_increased`

## Flags set by this event

`interphase_regected`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
