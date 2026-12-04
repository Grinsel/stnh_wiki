# Consolidation

- **Type:** Event
- **ID:** `preftl.2170`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2170](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2170)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** Consolidation (text key `preftl.2170.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_archaeologists_escaping` ([image](https://www.stnewhorizons.org/pictures/archaeologists_escaping.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

For the rebels on \[Target.GetName\], the future appears grim: under the inspired leadership of \[Target.Owner.GetRulerName\], pro-unification forces have seized power in most of the planet's population centers. Unity is imposed with an iron fist. Any dissent is swiftly crushed.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: Consolidation Nwo

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: Consolidation Nwo
- **Target:**
  - +50 Add Planet Devastation

## Options (3)

1. Understood.
2. Increase our aid to the rebels.
3. We can do more more to aid the pro-unification forces.

## Option 1 of 3: Understood.

Button text key: `UNDERSTOOD`

## Option 2 of 3: Increase our aid to the rebels.

Button text key: `preftl.2170.a`

**Tooltip:** *Continued support will increase the chances of a successful outcome by a modest percentage.* (key `increase_aid_tt`)

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 500
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 500

### Shows if

The option is only shown if:

- Current Situation Approach: Aid Rebels

### Effects

- Set Situation Flag: Aid Rebels 01
- **The owner:**
  - Gain Alloys -200, Minerals -500, Energy Credits -500

## Option 3 of 3: We can do more more to aid the pro-unification forces.

Button text key: `preftl.2170.b`

**Tooltip:** *Continued support will increase the chances of a successful outcome by a modest percentage.* (key `increase_aid_tt`)

### Requires

The option can only be picked if:

- **The owner:**
  - **Resource Stockpile Compare:**
    - Resource: Alloys
    - Value: at least 200
  - **Resource Stockpile Compare:**
    - Resource: Minerals
    - Value: at least 500
  - **Resource Stockpile Compare:**
    - Resource: Energy Credits
    - Value: at least 500

### Shows if

The option is only shown if:

- Current Situation Approach: Aid Leader

### Effects

- **The owner:**
  - Gain Alloys -200, Minerals -500, Energy Credits -500
- Set Situation Flag: Aid Leader 01

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
