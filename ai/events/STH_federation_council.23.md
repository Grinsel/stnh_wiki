# Federation Diplomatic Escort

- **Type:** Event
- **ID:** `STH_federation_council.23`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.23](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.23)

## Properties

- **Event type:** Ship (`ship_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation Diplomatic Escort (text key `STH_federation_council.23.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationVulcan` ([image](https://www.stnewhorizons.org/pictures/federationVulcan.webp))
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

The crew of the \[diplomatic_ship.GetName\] have successfully picked up the diplomats from \[fed_concerned_state.capital_scope.GetName\] and are now prepared to escort them to the awaiting conference that has been arranged on \[fed_new_state.capital_scope.GetName\].

All of the Federation are eagerly awaiting the results of the conference and the resumption of a united federation council.

## Trigger Conditions

The event can only fire if:

- **The owner:**
  - Country flag *"united_federation_of_planets"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Remember this as target *"diplomatic_ship"*
- Set ship flag *"diplomatic_ship"*
- **The leader:**
  - **Add Timed Trait:**
    - Trait: Leader is Escorting a Diplomat
    - `days = 800`
- **If the following is true:**
  - **For any country where:**
    - Country flag *"fed_pacifist_state"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"fed_pacifist_state"* is set
    - Remember this as target *"fed_new_state"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"fed_military_state"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"fed_military_state"* is set
    - Remember this as target *"fed_new_state"*
- **If the following is true:**
  - **For any country where:**
    - Country flag *"fed_auth_state"* is set
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"fed_auth_state"* is set
    - Remember this as target *"fed_new_state"*

## Options (3)

1. Prepare to depart for the next destination.
2. Prepare to depart for the next destination.
3. Set a course for the next destination.

## Option 1 of 3: Prepare to depart for the next destination.

Button text key: `STH_federation_council.23.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned leader where:**
    - Has trait **Leader is Escorting a Diplomat**
    - Leader Class: Commander

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Diplomatic Conference
    - Location: Event Target:Fed New State.Capital Scope

## Option 2 of 3: Prepare to depart for the next destination.

Button text key: `STH_federation_council.23.a`

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned leader where:**
    - Has trait **Leader is Escorting a Diplomat**
    - Leader Class: Legendary Leader

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Diplomatic Conference
    - Location: Event Target:Fed New State.Capital Scope

## Option 3 of 3: Set a course for the next destination.

Button text key: `STH_federation_council.23.b`

### Shows if

The option is only shown if:

- **The owner:**
  - **For any owned leader where:**
    - Has trait **Leader is Escorting a Diplomat**
    - Leader Class: Scientist

### Effects

- **The owner:**
  - **Enable special project:**
    - Name: Diplomatic Conference
    - Location: Event Target:Fed New State.Capital Scope

## Flags set by this event

`diplomatic_ship`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
