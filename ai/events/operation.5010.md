# Apprehended by \[patrol_drone.GetNamePlural\]

- **Type:** Event
- **ID:** `operation.5010`
- **Listed in:** [Events > operation](https://www.stnewhorizons.org/ai/events/groups/operation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5010](https://www.stnewhorizons.org/events.html?namespace=operation&selectedEvent=operation.5010)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `operation` (faction: generic, category: misc, 43 events)
- **Title:** Apprehended by \[patrol_drone.GetNamePlural\] (text key `operation.5010.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_romulanCommittee` ([image](https://www.stnewhorizons.org/pictures/romulanCommittee.webp))
- **Source file:** `nemesis_operations_events.txt`

## Description

The \[from.target.GetName\] has just been alerted to our presence. It seems we lacked sufficient intelligence on the local area, and our operatives have earned the attention of local \[patrol_drone.GetNamePlural\].

Operation \[from.GetName\] is not truly jeopardized yet, but Spymaster \[from.spynetwork.leader.GetName\] requires speedy assistance.

## Trigger Conditions

The event can only fire if:

- The source exists
- Is not a Machine Empire
- **The source -> Target:**
  - Is a Gestalt Consciousness

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **The source:**
  - Set Espionage Operation Progress Locked: **yes**
  - **Target:**
    - Set country flag *"drones_apprehended_operatives"*
    - *@root = true*
- Set country flag *"recent_op_apprehended_by_drones"* (600 days)

## Options (4)

1. We must trust in diplomacy.
2. We must trust in diplomacy.
3. We must trust in diplomacy.
4. Deploy our Asset.

## Option 1 of 4: We must trust in diplomacy.

Button text key: `operation.5010.a`

### Effects

- **Exclusive Trigger:**
  - **Any one of:**
    - **Opinion Level:**
      - Who: From.Target
      - Level: at least excellent
    - Is Improving Relations With: From.Target
- **Locked Random List:**
  - **8:**
    - Trigger event [operation.5011](https://www.stnewhorizons.org/ai/events/operation.5011.md) after 4 days
  - **2:**
    - **The source:**
      - Operation Random Events Coverblown: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [A Diplomatic Solution](https://www.stnewhorizons.org/ai/events/operation.5011.md) (`operation.5011`)

## Option 2 of 4: We must trust in diplomacy.

Button text key: `operation.5010.a`

### Effects

- **Exclusive Trigger:**
  - **Opinion Level:**
    - Who: From.Target
    - Level: at least neutral
- **Locked Random List:**
  - **6:**
    - Trigger event [operation.5011](https://www.stnewhorizons.org/ai/events/operation.5011.md) after 4 days
  - **4:**
    - **The source:**
      - Operation Random Events Coverblown: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [A Diplomatic Solution](https://www.stnewhorizons.org/ai/events/operation.5011.md) (`operation.5011`)

## Option 3 of 4: We must trust in diplomacy.

Button text key: `operation.5010.a`

### Effects

- **Exclusive Trigger:**
  - **Any one of:**
    - **Opinion Level:**
      - Who: From.Target
      - Level: fewer than neutral
    - **The source -> Target:**
      - Country flag *"drones_apprehended_operatives"* is set
      - *@root = true*
- **Locked Random List:**
  - **4:**
    - Trigger event [operation.5011](https://www.stnewhorizons.org/ai/events/operation.5011.md) after 4 days
  - **6:**
    - **The source:**
      - Operation Random Events Coverblown: **yes**

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1`

### Triggers events

- [A Diplomatic Solution](https://www.stnewhorizons.org/ai/events/operation.5011.md) (`operation.5011`)

## Option 4 of 4: Deploy our Asset.

Button text key: `operation.5010.b`

**Tooltip:** *Expending our Spy Network Asset will allow progress to resume.* (key `tooltip_espionage_asset_guaranteed_resume`)

### Shows if

The option is only shown if:

- **The source:**
  - **Any one of:**
    - Has Espionage Category: Manipulation AND Has Espionage Asset Manipulation:
    - Has Espionage Category: Sabotage AND Has Espionage Asset Sabotage:
    - Has Espionage Category: Subterfuge AND Has Espionage Asset Subterfuge:

### Effects

- **Icon:**
  - Icon: GFX Espionage Asset Icon
  - The Asset we have assigned to this Operation enables us to take this course of action.
- **The source:**
  - **If the following is true:**
    - Has Espionage Category: Manipulation
  - **Then do:**
    - **Spynetwork:**
      - Destroy Espionage Asset Manipulation: **yes**
  - **Otherwise, if:**
    - Has Espionage Category: Sabotage
  - **Then do:**
    - **Spynetwork:**
      - Destroy Espionage Asset Sabotage: **yes**
  - **Otherwise, if:**
    - Has Espionage Category: Subterfuge
  - **Then do:**
    - **Spynetwork:**
      - Destroy Espionage Asset Subterfuge: **yes**
- ***Behind the scenes:***
  - Trigger event [operation.5011](https://www.stnewhorizons.org/ai/events/operation.5011.md) after 4 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [A Diplomatic Solution](https://www.stnewhorizons.org/ai/events/operation.5011.md) (`operation.5011`)

## After Effects

Executed after the player has picked an option (whichever it is):

- **The source:**
  - Set Espionage Operation Progress Locked: **no**

## Triggers (1)

Events this event fires:

- [A Diplomatic Solution](https://www.stnewhorizons.org/ai/events/operation.5011.md) (`operation.5011`) - from option 1, option 2, option 3, option 4

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Apprehended by \[patrol_drone.GetNamePlural\]](https://www.stnewhorizons.org/ai/events/operation.5010.md) (`operation.5010`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Apprehended by \[patrol_drone.GetNamePlural\]](https://www.stnewhorizons.org/ai/events/operation.5010.md) (`operation.5010`) <- **this event**
- depth 1: [A Diplomatic Solution](https://www.stnewhorizons.org/ai/events/operation.5011.md) (`operation.5011`)

## Flags set by this event

`drones_apprehended_operatives`, `recent_op_apprehended_by_drones`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
