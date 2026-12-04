# Toxic Field Work

- **Type:** Event
- **ID:** `operation.5025`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5025](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5025)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Toxic Field Work (text key `operation.5025.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `GFX_evt_toxic` ([image](https://www.stnewhorizons.org/pictures/toxic_planet.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Something about the \[from.target.GetName\] living environment appears mildly toxic to the \[GetIndividualNamePlural\] assigned to Operation \[from.GetName\]. Our operative is beginning to show symptoms which at best impair their function, and at worst single them out within the hostile \[from.target.GetGestaltEntityName\].

**Condition** (this text is used if):

- **The source -> Target:**
  - **None of the following:**
    - Country flag *"toxic_field_studied_by"* is set
    - *@root = true*

## Description variant 2 of 2

There has been a subtle change within the \[from.target.GetName\] living environment, which has once again become mildly toxic to us. Our operative is beginning to show symptoms which at best impair their function, and at worst single them out within the hostile \[from.target.GetGestaltEntityName\].

**Condition** (this text is used if):

- **The source -> Target:**
  - Country flag *"toxic_field_studied_by"* is set
  - *@root = true*

## Trigger Conditions

The event can only fire if:

- The source exists

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
  - Remember this as target *"toxic_field_operation"*
  - **Target:**
    - Remember this as target *"toxic_field_country"*
- Set country flag *"recent_op_toxic_field"* (1000 days)

## Options (2)

1. We should research a solution.
2. We must continue with haste.

## Option 1 of 2: We should research a solution.

Button text key: `operation.5025.a`

### Effects

- **Enable special project:**
  - Name: Toxic Field Work
  - Location: Capital Scope
  - Owner: Root

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

## Option 2 of 2: We must continue with haste.

Button text key: `operation.5025.b`

**Tooltip:** *There is a risk that all Operations conducted in the \[toxic_field_country.GetName\] may become more difficult for a time, until we can develop antibodies.* (key `operation.5025.b.tooltip`)

### Effects

- ***Behind the scenes:***
  - **Randomly choose one of:**
    - **2:**
      - **Modifier:**
        - `factor = 0.6`
        - Has trait **Adaptive**
      - **Modifier:**
        - `factor = 0.3`
        - Has trait **Extremely Adaptive** OR Has trait **Survivors**
      - **The source:**
        - **Spynetwork:**
          - Apply modifier **"Toxic Field Work"** for 920 days
          - **Target:**
            - Set country flag *"toxic_field_studied_by"*
            - *@root = true*
    - **3:**
- **The source:**
  - Set Espionage Operation Progress Locked: **no**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 5`

### Flags set

`toxic_field_studied_by`

## Flags set by this event

`recent_op_toxic_field`, `toxic_field_studied_by`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
