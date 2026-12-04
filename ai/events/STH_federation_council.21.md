# Federation Diplomatic Escort

- **Type:** Event
- **ID:** `STH_federation_council.21`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.21](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.21)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation Diplomatic Escort (text key `STH_federation_council.21.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationTellar` ([image](https://www.stnewhorizons.org/pictures/federationTellar.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Federation councils have arranged a conference between \[fed_pacifist_state.GetName\] and the concerned dignitaries from Member World \[fed_concerned_state.GetName\] to be held on the homeworld of \[fed_pacifist_state.capital_scope.GetName\].

The Federation ambassador for \[fed_concerned_state.GetName\] needs to be escorted from their homeworld to meet with \[fed_pacifist_state_leader.GetName\].

## Trigger Conditions

The event can only fire if:

- Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Has **Militarist** ethic OR Has **Authoritarian** ethic OR Has civic **Warrior Culture**
    - Country flag *"united_federation_of_planets_member"* is set OR Country type is **Ufp Member World**
  - Set country flag *"fed_concerned_state"*
  - Remember this as target *"fed_concerned_state"*
  - **The leader:**
    - Remember this as target *"fed_concerned_state_leader"*
- **Pick a random country:**
  - **Where:**
    - Has **Pacifist** ethic OR Has **Fanatic Pacifist** ethic
    - Country flag *"federationAccessionState"* is set
  - Remember this as target *"fed_pacifist_state"*
  - Set country flag *"fed_pacifist_state"*
  - **The leader:**
    - Remember this as target *"fed_pacifist_state_leader"*

## Options (3)

1. Send a military escort.
2. Send a military escort.
3. Send a science ship.

## Option 1 of 3: Send a military escort.

Button text key: `STH_federation_council.21.a`

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:Fed Concerned State.Capital Scope

## Option 2 of 3: Send a military escort.

Button text key: `STH_federation_council.21.a`

### Shows if

The option is only shown if:

- **For any owned leader where:**
  - Leader Class: Legendary Leader

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:Fed Concerned State.Capital Scope

## Option 3 of 3: Send a science ship.

Button text key: `STH_federation_council.21.b`

### Effects

- **Enable special project:**
  - Name: Diplomatic Conference
  - Location: Event Target:Fed Concerned State.Capital Scope

## Triggered By (1)

Events that fire this event:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.20.md) (`STH_federation_council.20`) - via option 2 "We shall arrange a conference between both sides."

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.20.md) (`STH_federation_council.20`); this event is at depth 1.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.20.md) (`STH_federation_council.20`)
- depth 1: [Federation Diplomatic Escort](https://www.stnewhorizons.org/ai/events/STH_federation_council.21.md) (`STH_federation_council.21`) <- **this event**

## Flags set by this event

`fed_concerned_state`, `fed_pacifist_state`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
