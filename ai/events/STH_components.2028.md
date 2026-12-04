# Refusal to Pay

- **Type:** Event
- **ID:** `STH_components.2028`
- **Listed in:** [Events > STH_components](https://www.stnewhorizons.org/ai/events/groups/sth-components.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2028](https://www.stnewhorizons.org/events.html?namespace=STH_components&selectedEvent=STH_components.2028)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_components` (faction: generic, category: misc, 49 events)
- **Title:** Refusal to Pay (text key `STH_components.2028.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_captured_leader2` ([image](https://www.stnewhorizons.org/pictures/captured_leader_2.webp))
- **Source file:** `STH_component_events.txt`

## Description

Following the unwillingness of \[from.GetName\] to pay for \[fromfrom.GetHisHer\] return, enemy Commander \[fromfrom.GetName\] remains in our custody. What is to be \[fromfrom.GetHisHer\] fate?

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - **Clone a leader:**
    - **Target:** fromfrom
    - **Effect:**
      - Remember this as target *"executed_commander_by"*
      - *@root = true*
- `event_target:executed_commander_by = true`
- **@Root:**
  - **Kill leader:**
    - Show Notification: **yes**
    - Executed: **yes**
- **Pick a random owned planet:**
  - **Where:**
    - Free housing: more than 0
    - **Habitability:**
      - Who: Event Target:GornSpecies
      - Value: more than 0.3
  - Remember this as target *"gornPlanet"*

## Options (4)

1. Execute the Prisoner.
2. Let them rot.
3. Send them to a Prison Camp.
4. Give them to the Gorn Infants.

## Option 1 of 4: Execute the Prisoner.

Button text key: `STH_components.2028.a`

### Requires

The option can only be picked if:

- **None of these:**
  - Is Xenophile
  - Is Pacifist

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Unity
  - `value = 18`
  - `min = 250`
  - `max = 1500`

## Option 2 of 4: Let them rot.

Button text key: `STH_components.2028.b`

### Requires

The option can only be picked if:

- **None of these:**
  - Is Xenophobe
  - Is Militarist

### Effects

- **Gain monthly resources (scaled):**
  - Resource: Influence
  - `value = 6`
  - `min = 40`
  - `max = 100`

## Option 3 of 4: Send them to a Prison Camp.

Button text key: `STH_components.2028.c`

### Effects

- Gain 100 intel on The source
- **Gain monthly resources (scaled):**
  - Resource: Alloys
  - `value = 6`
  - `min = 40`
  - `max = 100`

## Option 4 of 4: Give them to the Gorn Infants.

Button text key: `STH_components.2027.gor`

### Requires

The option can only be picked if:

- Target "gornPlanet" exists

### Shows if

The option is only shown if:

- Country flag *"gorn_empire"* is set

### Effects

- **Target "gornPlanet":**
  - **Create Pop Group:**
    - Species: Event Target:GornSpecies
    - `size = 100`
    - **Effect:**
      - Set Pop Group Flag: Init Spawn
      - Apply modifier **"Gorn Infant"** for 100 days

## After Effects

Executed after the player has picked an option (whichever it is):

- ***Behind the scenes:***
  - **The source's source:**
    - **Kill leader:**
      - Show Notification: **no**

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
