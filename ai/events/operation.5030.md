# Excess Noise

- **Type:** Event
- **ID:** `operation.5030`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5030](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5030)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Excess Noise (text key `operation.5030.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_sapient_AI` ([image](https://www.stnewhorizons.org/pictures/sapient_AI.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The environment on \[excess_noise_country.GetAdj\] worlds has become riddled with electrostatic noise - far more than we had anticipated. The disguised drones we have assigned to Operation \[from.GetName\] are experiencing patchy data loss as a result. This poses significant risks to our data-gathering, and increases our chances of exposure.

**Condition** (this text is used if):

- **The source -> Target:**
  - **None of the following:**
    - Country flag *"excess_noise_studied_by"* is set
    - *@root = true*

## Description variant 2 of 2

The environment on \[excess_noise_country.GetAdj\] worlds has once again become riddled with electrostatic noise, in frequencies we are not yet accustomed to. The disguised drones we have assigned to Operation \[from.GetName\] are experiencing patchy data loss as a result. This poses significant risks to our data-gathering, and increases our chances of exposure.

**Condition** (this text is used if):

- **The source -> Target:**
  - Country flag *"excess_noise_studied_by"* is set
  - *@root = true*

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
  - Remember this as target *"excess_noise_operation"*
  - **Target:**
    - Remember this as target *"excess_noise_country"*
- Set country flag *"recent_op_excess_noise"* (1000 days)

## Options (2)

1. `operation.5030.a`
2. `operation.5030.b`

An option name shown in code is the localisation key of the button text; that key has no text in the game's localisation files.

## Option 1 of 2: `operation.5030.a`

### Effects

- **Enable special project:**
  - Name: Excess Noise
  - Location: Capital Scope
  - Owner: Root

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 2 of 2: `operation.5030.b`

**Tooltip:** *There is a risk that all Operations conducted in the \[excess_noise_country.GetName\] may become more difficult for a time, until we can adapt our hardware.* (key `operation.5030.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - **Modifier:**
        - `factor = 0.6`
        - Has trait **Custom-Made**
      - **Modifier:**
        - `factor = 0.3`
        - Has trait **Recycled**
      - **The source:**
        - **Spynetwork:**
          - Apply modifier **"Excess Noise"** for 920 days
        - **Target:**
          - Set country flag *"excess_noise_studied_by"*
          - *@root = true*
    - **3:**
- **The source:**
  - Set Espionage Operation Progress Locked: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Flags set

`excess_noise_studied_by`

## Flags set by this event

`excess_noise_studied_by`, `recent_op_excess_noise`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
