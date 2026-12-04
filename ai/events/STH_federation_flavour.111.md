# Diplomatic Mission

- **Type:** Event
- **ID:** `STH_federation_flavour.111`
- **Listed in:** [Events > STH_federation_flavour](https://www.stnewhorizons.org/ai/events/groups/sth-federation-flavour.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.111](https://www.stnewhorizons.org/events.html?namespace=STH_federation_flavour&selectedEvent=STH_federation_flavour.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_flavour` (faction: federation, category: misc, 80 events)
- **Title:** Diplomatic Mission (text key `STH_federation_flavour.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_flavour_events.txt`

## Description

Captain's Log - Captain \[accessionStateLeader.GetName\]: With the ongoing negotiations to bring \[From.GetName\] into \[Root.GetName\] in full swing, Starfleet has tasked us with an important diplomatic mission to \[From.capital_scope.GetName\] to provide some additional impetus to the ongoing discussions and help smooth out some of the sticking points.

We shall make our way to their homeworld and demonstrate the best that \[Root.GetName\] has to offer.

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set
- **Not:** Country flag *"federation_integration_leader_cooldown"* is set
- **FromFrom:**
  - Situation Progress: more than 75

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random owned leader:**
  - **Where:**
    - Is Stnh Commander: OR Leader Class: Scientist
  - **Weights:**
    - `base = 1`
    - **Modifier:**
      - `factor = 1000`
      - Is Hero: **yes**
    - **Modifier:**
      - `factor = 100`
      - Is Named Leader: **yes**
    - **Modifier:**
      - `factor = 5`
      - Has trait **Diplomatic**
    - **Modifier:**
      - `factor = 10`
      - Has trait **Experienced Diplomat**
  - Remember this as target *"accessionStateLeader"*

## Options (3)

1. Send a Commander.
2. Send a Scientist.
3. Dismiss.

## Option 1 of 3: Send a Commander.

Button text key: `STH_federation_flavour.111.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 25

### Effects

- Set country flag *"federation_integration_leader_cooldown"* (4 years)
- **FromFrom:**
  - Set Situation Locked: **yes**
- **Enable special project:**
  - Name: Meet with Officials
  - Location: From.Capital Scope
- Tiny Fixed Unity Cost: **yes**

### Flags set

`federation_integration_leader_cooldown`

## Option 2 of 3: Send a Scientist.

Button text key: `STH_federation_flavour.111.b`

### Requires

The option can only be picked if:

- Has Unity: Amount: at least 25

### Effects

- Set country flag *"federation_integration_leader_cooldown"* (4 years)
- **FromFrom:**
  - Set Situation Locked: **yes**
- **Enable special project:**
  - Name: Meet with Officials
  - Location: From.Capital Scope
- Tiny Fixed Unity Cost: **yes**

### Flags set

`federation_integration_leader_cooldown`

## Option 3 of 3: Dismiss.

Button text key: `STH_federation_flavour.111.c`

### Effects

- Set country flag *"federation_integration_leader_cooldown"* (4 years)
- **FromFrom:**
  - -50 Add Situation Progress

### Flags set

`federation_integration_leader_cooldown`

## Flags set by this event

`federation_integration_leader_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
