# Mistaken for Food

- **Type:** Event
- **ID:** `operation.5020`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5020](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5020)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Mistaken for Food (text key `operation.5020.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

A primal aspect of the \[from.target.GetName\] entity has mistaken our operatives for food, and is now fixated upon hunting them. This particular \[from.target.GetSpeciesName\] \[from.target.GetIndividualName\] seems to instinctively regard anything other than itself as a source of potential nutrition.

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
- Set country flag *"recent_op_drones_hunted"* (600 days)

## Options (4)

1. We should lure it away.
2. We should lure it away.
3. Keep moving! We adapt and survive.
4. Hunt the hunter. Deploy the Warrior Drone.

## Option 1 of 4: We should lure it away.

Button text key: `operation.5020.a`

### Effects

- **Exclusive Trigger:**
  - **The source -> Target:**
    - Is not a Lithoid empire
  - **Resource Stockpile Compare:**
    - Resource: Food
    - Value: more than 400
- Gain Food -200

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 3`

## Option 2 of 4: We should lure it away.

Button text key: `operation.5020.a`

### Effects

- **Exclusive Trigger:**
  - **The source -> Target:**
    - Is a Lithoid empire
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: more than 400
- Medium Fixed Minerals Cost: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 2`

## Option 3 of 4: Keep moving! We adapt and survive.

Button text key: `operation.5020.b`

### Effects

- **The source -> Spynetwork:**
  - Apply modifier **"Mistaken for Food"** for 280 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`
- **More likely (x10)** if
  - **Any one of:**
    - **All of:**
      - **The source -> Target:**
        - Is not a Lithoid empire
      - **Resource Stockpile Compare:**
        - Resource: Food
        - Value: at most 600
    - **All of:**
      - **The source -> Target:**
        - Is a Lithoid empire
      - **Resource Stockpile Compare:**
        - Resource: Minerals
        - Value: at most 600

## Option 4 of 4: Hunt the hunter. Deploy the Warrior Drone.

Button text key: `operation.5020.c`

**Tooltip:** *Expending our Spy Network Asset will allow progress to resume.* (key `tooltip_espionage_asset_guaranteed_resume`)

### Shows if

The option is only shown if:

- **Any one of:**
  - **The source:**
    - Has Espionage Asset: Warrior Drone
  - **The source -> Spynetwork:**
    - Has Espionage Asset: Warrior Drone

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - An Asset within this Spy Network enables us to take this course of action.
- **If the following is true:**
  - **The source:**
    - Has Espionage Asset: Warrior Drone
- **Then do:**
  - **The source:**
    - Destroy Espionage Asset: Warrior Drone
- **Otherwise, if:**
  - **The source -> Spynetwork:**
    - Has Espionage Asset: Warrior Drone
- **Then do:**
  - **The source -> Spynetwork:**
    - Destroy Espionage Asset: Warrior Drone

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 15`

## Flags set by this event

`recent_op_drones_hunted`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
