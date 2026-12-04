# War Crimes

- **Type:** Event
- **ID:** `preftl.2175`
- **Listed in:** [Events > preftl](https://www.stnewhorizons.org/ai/events/groups/preftl.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2175](https://www.stnewhorizons.org/events.html?namespace=preftl&selectedEvent=preftl.2175)

## Properties

- **Event type:** Situation (`situation_event`)
- **Namespace:** `preftl` (faction: generic, category: misc, 111 events)
- **Title:** War Crimes (text key `preftl.2175.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Location scope:** `target`
- **Picture:** `GFX_evt_archaeologists_escaping` ([image](https://www.stnewhorizons.org/pictures/archaeologists_escaping.webp))
- **Source file:** `first_contact_dlc_situation_events.txt`

## Description

Battles rage on \[Target.GetName\], where pro-unification and rebel forces continue to tear one another to pieces. In this struggle, no weapon or tactic is off-limit, and atrocities have been committed on both sides.

## Trigger Conditions

The event can only fire if:

- **Not:** Has Situation Flag: War Crimes Nwo

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set Situation Flag: War Crimes Nwo
- **Target:**
  - +50 Add Planet Devastation

## Options (3)

1. Understood.
2. The rebels need our help now more than ever.
3. Increase support to the pro-unification forces.

## Option 1 of 3: Understood.

Button text key: `UNDERSTOOD`

## Option 2 of 3: The rebels need our help now more than ever.

Button text key: `preftl.2175.a`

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

- Set Situation Flag: Aid Rebels 02
- **The owner:**
  - Gain Alloys -200, Minerals -500, Energy Credits -500

## Option 3 of 3: Increase support to the pro-unification forces.

Button text key: `preftl.2175.b`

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

- Set Situation Flag: Aid Leader 02
- **The owner:**
  - Gain Alloys -200, Minerals -500, Energy Credits -500

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
