# Member State Objections

- **Type:** Event
- **ID:** `STH_federation_flavour.127`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.127](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.127)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Member State Objections (text key `STH_federation_flavour.127.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

President \[Root.GetRulerName\] we must formally object to the Federation's continued discussions with \[From.GetName\], their views and treatment of the female gender are an affront to what many within the \[Root.GetName\] believe in!

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **From:**
  - Misogynist: **yes**
- **FromFrom:**
  - Situation Progress: more than 1200
  - **Not:** Has Situation Flag: Situation Federation Membership Event Cooldown
- **For any subject where:**
  - Country type is **Ufp Member World**
  - Misandrist: OR Historically Misandrist:

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Random Subject:**
  - **Where:**
    - Country type is **Ufp Member World**
    - Misandrist: OR Historically Misandrist:
  - Remember this as target *"objectionState"*
  - **Pick a random owned leader:**
    - **Where:**
      - Is the ruler
    - Remember this as target *"objectionStateRuler"*

## Options (2)

1. Send a diplomatic team to discuss.
2. Dissmiss their concerns.

## Option 1 of 2: Send a diplomatic team to discuss.

Button text key: `STH_federation_flavour.126.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 100

### Effects

- **FromFrom:**
  - **Set Timed Situation Flag:**
    - Flag: Situation Federation Membership Event Cooldown
    - `days = 36`
- Medium Fixed Unity Cost: **yes**
- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:ObjectionState.Capital Scope

## Option 2 of 2: Dissmiss their concerns.

Button text key: `STH_federation_flavour.126.b`

### Effects

- **FromFrom:**
  - -50 Add Situation Progress
  - **Set Timed Situation Flag:**
    - Flag: Situation Federation Membership Event Cooldown
    - `days = 36`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
