# Xindi Council

- **Type:** Event
- **ID:** `STH_xindi_mechanic.10`
- **Listed in:** [Events > STH_xindi_mechanic](https://www.stnewhorizons.org/ai/events/groups/sth-xindi-mechanic.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.10](https://www.stnewhorizons.org/events.html?namespace=STH_xindi_mechanic&selectedEvent=STH_xindi_mechanic.10)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_xindi_mechanic` (faction: xindi, category: misc, 14 events)
- **Title:** Xindi Council (text key `STH_xindi_mechanic.10.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_xindiCouncil1` ([image](https://www.stnewhorizons.org/pictures/xindiCouncil1.webp))
- **Source file:** `STH_xindi_mechanic.txt`

## Description

Following the destruction of Xindus at the end of the Century of War, the remaining Xindi species vowed to never again take arms against each other and unite in the search for a new homeworld.

The Xindi Council was formed to ensure the voices of all were heard.

While most matters are agreed through majority votes by the ten Council members, one member is elected to act as a Chairperson. The position is mostly ceremonial in nature but the holder can in practice steer some areas of Xindi policy by them self.

Historically the role rotates to a different Xindi species at the end of the Chairperson's term.

## Trigger Conditions

The event can only fire if:

- Country flag *"xindi_council"* is set
- **Any Owned Pop Species:**
  - **Any one of:**
    - Species class is **Arboreal**
    - Species class is **Aquatic**
    - Species class is **Insectoid**
    - Species class is **Mammalian**
    - Species class is **Reptilian**
    - Species class is **Avian**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Full Citizenship

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Ensure Xindi Council Population Representation: **yes**
- Ensure Xindi Council Species Rights: **yes**
- Set country flag *"recent_xindi_council_mechanic"* (1800 days)

## Options (6)

1. Elect Xindi-Arboreal.
2. Elect Xindi-Aquatic.
3. Elect Xindi-Insectoid.
4. Elect Xindi-Primate.
5. Elect Xindi-Reptilian.
6. Elect Xindi-Avian.

## Option 1 of 6: Elect Xindi-Arboreal.

Button text key: `STH_xindi_mechanic.10.a`

### Requires

The option can only be picked if:

- **Any Owned Pop Species:**
  - Species class is **Arboreal**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Full Citizenship
- **Any one of:**
  - **None of the following:**
    - **The leader:**
      - **The species:**
        - Species class is **Arboreal**
  - **Resource Stockpile Compare:**
    - Resource: Unity
    - Value: at least 50

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The leader:**
      - **The species:**
        - Species class is **Arboreal**
  - **Then do:**
    - Small Fixed Unity Cost: **yes**
    - *Instability may arise if power remains concentrated in one race for too long. Unity: -50*
  - **Otherwise:**
    - Medium Fixed Unity Reward: **yes**
    - *Rotating power among the Xindi races ensures stability. Unity: +50*
  - Trigger event [STH_xindi_mechanic.11](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.11.md)

### Triggers events

- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.11.md) (`STH_xindi_mechanic.11`)

## Option 2 of 6: Elect Xindi-Aquatic.

Button text key: `STH_xindi_mechanic.10.b`

### Requires

The option can only be picked if:

- **Any Owned Pop Species:**
  - Species class is **Aquatic**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Full Citizenship
- **Any one of:**
  - **None of the following:**
    - **The leader:**
      - **The species:**
        - Species class is **Aquatic**
  - **Resource Stockpile Compare:**
    - Resource: Unity
    - Value: at least 50

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The leader:**
      - **The species:**
        - Species class is **Aquatic**
  - **Then do:**
    - Small Fixed Unity Cost: **yes**
    - *Instability may arise if power remains concentrated in one race for too long. Unity: -50*
  - **Otherwise:**
    - Medium Fixed Unity Reward: **yes**
    - *Rotating power among the Xindi races ensures stability. Unity: +50*
  - Trigger event [STH_xindi_mechanic.12](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.12.md)

### Triggers events

- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.12.md) (`STH_xindi_mechanic.12`)

## Option 3 of 6: Elect Xindi-Insectoid.

Button text key: `STH_xindi_mechanic.10.c`

### Requires

The option can only be picked if:

- **Any Owned Pop Species:**
  - Species class is **Insectoid**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Full Citizenship
- **Any one of:**
  - **None of the following:**
    - **The leader:**
      - **The species:**
        - Species class is **Insectoid**
  - **Resource Stockpile Compare:**
    - Resource: Unity
    - Value: at least 50

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The leader:**
      - **The species:**
        - Species class is **Insectoid**
  - **Then do:**
    - Small Fixed Unity Cost: **yes**
    - *Instability may arise if power remains concentrated in one race for too long. Unity: -50*
  - **Otherwise:**
    - Medium Fixed Unity Reward: **yes**
    - *Rotating power among the Xindi races ensures stability. Unity: +50*
  - Trigger event [STH_xindi_mechanic.13](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.13.md)

### Triggers events

- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.13.md) (`STH_xindi_mechanic.13`)

## Option 4 of 6: Elect Xindi-Primate.

Button text key: `STH_xindi_mechanic.10.d`

### Requires

The option can only be picked if:

- **Any Owned Pop Species:**
  - Species class is **Mammalian**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Full Citizenship
- **Any one of:**
  - **None of the following:**
    - **The leader:**
      - **The species:**
        - Species class is **Mammalian**
  - **Resource Stockpile Compare:**
    - Resource: Unity
    - Value: at least 50

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The leader:**
      - **The species:**
        - Species class is **Mammalian**
  - **Then do:**
    - Small Fixed Unity Cost: **yes**
    - *Instability may arise if power remains concentrated in one race for too long. Unity: -50*
  - **Otherwise:**
    - Medium Fixed Unity Reward: **yes**
    - *Rotating power among the Xindi races ensures stability. Unity: +50*
  - Trigger event [STH_xindi_mechanic.14](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.14.md)

### Triggers events

- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.14.md) (`STH_xindi_mechanic.14`)

## Option 5 of 6: Elect Xindi-Reptilian.

Button text key: `STH_xindi_mechanic.10.e`

### Requires

The option can only be picked if:

- **Any Owned Pop Species:**
  - Species class is **Reptilian**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Full Citizenship
- **Any one of:**
  - **None of the following:**
    - **The leader:**
      - **The species:**
        - Species class is **Reptilian**
  - **Resource Stockpile Compare:**
    - Resource: Unity
    - Value: at least 50

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The leader:**
      - **The species:**
        - Species class is **Reptilian**
  - **Then do:**
    - Small Fixed Unity Cost: **yes**
    - *Instability may arise if power remains concentrated in one race for too long. Unity: -50*
  - **Otherwise:**
    - Medium Fixed Unity Reward: **yes**
    - *Rotating power among the Xindi races ensures stability. Unity: +50*
  - Trigger event [STH_xindi_mechanic.15](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.15.md)

### Triggers events

- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.15.md) (`STH_xindi_mechanic.15`)

## Option 6 of 6: Elect Xindi-Avian.

Button text key: `STH_xindi_mechanic.10.f`

### Requires

The option can only be picked if:

- **Any Owned Pop Species:**
  - Species class is **Avian**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Full Citizenship
- **Any one of:**
  - **None of the following:**
    - **The leader:**
      - **The species:**
        - Species class is **Avian**
  - **Resource Stockpile Compare:**
    - Resource: Unity
    - Value: at least 50

### Shows if

The option is only shown if:

- **Any Owned Pop Species:**
  - Species class is **Avian**
  - **Has Citizenship Type:**
    - Empire: Root
    - Type: Full Citizenship

### Effects

- ***Behind the scenes:***
  - **If the following is true:**
    - **The leader:**
      - **The species:**
        - Species class is **Avian**
  - **Then do:**
    - Small Fixed Unity Cost: **yes**
    - *Instability may arise if power remains concentrated in one race for too long. Unity: -50*
  - **Otherwise:**
    - Medium Fixed Unity Reward: **yes**
    - *Rotating power among the Xindi races ensures stability. Unity: +50*
  - Trigger event [STH_xindi_mechanic.16](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.16.md)

### Triggers events

- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.16.md) (`STH_xindi_mechanic.16`)

## Triggers (6)

Events this event fires:

- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.11.md) (`STH_xindi_mechanic.11`) - from option 1
- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.12.md) (`STH_xindi_mechanic.12`) - from option 2
- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.13.md) (`STH_xindi_mechanic.13`) - from option 3
- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.14.md) (`STH_xindi_mechanic.14`) - from option 4
- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.15.md) (`STH_xindi_mechanic.15`) - from option 5
- [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.16.md) (`STH_xindi_mechanic.16`) - from option 6

## Event Chain

Part of a chain of 7 events linked by triggering. Chain start: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.10.md) (`STH_xindi_mechanic.10`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.10.md) (`STH_xindi_mechanic.10`) <- **this event**
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.11.md) (`STH_xindi_mechanic.11`)
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.12.md) (`STH_xindi_mechanic.12`)
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.13.md) (`STH_xindi_mechanic.13`)
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.14.md) (`STH_xindi_mechanic.14`)
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.15.md) (`STH_xindi_mechanic.15`)
- depth 1: [Xindi Council](https://www.stnewhorizons.org/ai/events/STH_xindi_mechanic.16.md) (`STH_xindi_mechanic.16`)

## Flags set by this event

`recent_xindi_council_mechanic`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
