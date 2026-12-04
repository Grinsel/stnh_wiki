# The Treaty of Algeron

- **Type:** Event
- **ID:** `STH_tomed.31`
- **Listed in:** [Events > STH_tomed](https://www.stnewhorizons.org/ai/events/groups/sth-tomed.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.31](https://www.stnewhorizons.org/events.html?namespace=STH_tomed&selectedEvent=STH_tomed.31)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_tomed` (faction: romulan, category: misc, 45 events)
- **Title:** The Treaty of Algeron (text key `STH_tomed.31.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** Yes
- **Picture:** `sth_GFX_evt_cloaking_ship` ([image](https://www.stnewhorizons.org/pictures/cloaking_ship.webp))
- **Source file:** `STH_tomed_incident_events.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

The Romulan negotiator takes a moment and then agrees that both sides should de-escalate the situation and stand down their forces and withdraw behind the established borders.

With many now suffering on the worlds that were attacked, many are calling on reparations from Romulus to help the colony recover, however this is unlikely to be an agreeable option.

## Description variant 2 of 2

The Romulan negotiator takes a moment and then agrees that both sides should de-escalate the situation and stand down their forces and withdraw behind the established borders.

Additionally, the Romulans are demanding that we abandon our research into Cloaking and place a ban on all further research into this area.

With many now suffering on the worlds that were attacked, many are calling on reparations from Romulus to help the colony recover, perhaps trading cloaking tech for aid helping our citizens is an agreeable trade off?

## Options (5)

1. Accept ban, push for reparations.
2. Accept cloaking ban.
3. Reject ban, push for reparations.
4. Push for reparations.
5. Accept basic terms.

## Option 1 of 5: Accept ban, push for reparations.

Button text key: `STH_tomed.31.a`

### Shows if

The option is only shown if:

- Country flag *"federation_tomed_algeron_cloakban"* is set

### Effects

- Set country flag *"federation_tomed_algeron_reparations"*
- Set country flag *"federation_tomed_algeron_cloak_banned"*
- **Abort Special Project:**
  - Type: Research Cloaking Technology
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Set country flag *"romulan_tomed_algeron_ufp_cloak_banned_reparations"*
    - Trigger event [STH_tomed.32](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`)

### Flags set

`federation_tomed_algeron_cloak_banned`, `federation_tomed_algeron_reparations`, `romulan_tomed_algeron_ufp_cloak_banned_reparations`

## Option 2 of 5: Accept cloaking ban.

Button text key: `STH_tomed.31.b`

### Shows if

The option is only shown if:

- Country flag *"federation_tomed_algeron_cloakban"* is set

### Effects

- Set country flag *"federation_tomed_algeron_cloak_banned"*
- **Abort Special Project:**
  - Type: Research Cloaking Technology
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Set country flag *"romulan_tomed_algeron_ufp_cloak_banned"*
    - Trigger event [STH_tomed.32](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 25`
- **+100 priority**

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`)

### Flags set

`federation_tomed_algeron_cloak_banned`, `romulan_tomed_algeron_ufp_cloak_banned`

## Option 3 of 5: Reject ban, push for reparations.

Button text key: `STH_tomed.31.c`

### Shows if

The option is only shown if:

- Country flag *"federation_tomed_algeron_cloakban"* is set

### Effects

- Set country flag *"federation_tomed_algeron_cloak_rejectcloak_reparations"*
- **If the following is true:**
  - Has First Contact Dlc: **yes**
- **Then do:**
  - **Give Technology:**
    - Tech: Holographic Projection Grid
- **If the following is true:**
  - Has First Contact Dlc: **no**
- **Then do:**
  - **Give Technology:**
    - Tech: Holographic Projection Grid
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Set country flag *"romulans_tomed_algeron_cloak_rejectcloak_reparations"*
    - Trigger event [STH_tomed.32](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 25`
- **+100 priority**

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`)

### Flags set

`federation_tomed_algeron_cloak_rejectcloak_reparations`, `romulans_tomed_algeron_cloak_rejectcloak_reparations`

## Option 4 of 5: Push for reparations.

Button text key: `STH_tomed.31.d`

### Shows if

The option is only shown if:

- Country flag *"federation_tomed_algeron_withdraw"* is set

### Effects

- Set country flag *"federation_tomed_algeron_reparations"*
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Set country flag *"romulan_tomed_algeron_ufp_reparations_only"*
    - Trigger event [STH_tomed.32](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) after 1 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 25`
- **+100 priority**

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`)

### Flags set

`federation_tomed_algeron_reparations`, `romulan_tomed_algeron_ufp_reparations_only`

## Option 5 of 5: Accept basic terms.

Button text key: `STH_tomed.31.e`

### Effects

- Set country flag *"federation_tomed_algeron_accept_all"*
- **If the following is true:**
  - Country flag *"federation_tomed_algeron_cloakban"* is set
- **Then do:**
  - Set country flag *"federation_tomed_algeron_cloak_banned"*
- **Abort Special Project:**
  - Type: Research Cloaking Technology
- ***Behind the scenes:***
  - **Pick a random country:**
    - **Where:**
      - Country flag *"romulan_star_empire"* is set
    - Set country flag *"romulan_tomed_algeron_accept_all"*
    - Trigger event [STH_tomed.32](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) after 1 days

### Triggers events

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`)

### Flags set

`federation_tomed_algeron_accept_all`, `federation_tomed_algeron_cloak_banned`, `romulan_tomed_algeron_accept_all`

## Triggered By (1)

Events that fire this event:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.30.md) (`STH_tomed.30`) - via option 1 "Agree and withdraw our forces.", option 2 "Agree, but insist on a cloaking ban."

## Triggers (1)

Events this event fires:

- [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`) - from option 1, option 2, option 3, option 4, option 5

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 14.

Full member list: see the chain start's page. Shortest link path from the start to this event (each step is a "triggers" link in either direction):

- depth 0: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md)
- depth 1: [`STH_tng.1`](https://www.stnewhorizons.org/ai/events/STH_tng.1.md)
- depth 2: [Galaxy Creation - Minor Empires](https://www.stnewhorizons.org/ai/events/sth_start.1005.md) (`sth_start.1005`)
- depth 3: [`STH_tng.11`](https://www.stnewhorizons.org/ai/events/STH_tng.11.md)
- depth 4: [USS Titan NCC-1777 Commissioned](https://www.stnewhorizons.org/ai/events/STH_shipyards.528.md) (`STH_shipyards.528`)
- depth 5: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.30.md) (`STH_shipyards.30`)
- depth 6: [Available Starship designs](https://www.stnewhorizons.org/ai/events/STH_shipyards.29.md) (`STH_shipyards.29`)
- depth 7: [Advanced Starship Design Bureau](https://www.stnewhorizons.org/ai/events/STH_shipyards.10.md) (`STH_shipyards.10`)
- depth 8: [Advance Diplomacy Menu](https://www.stnewhorizons.org/ai/events/STH_policy.999.md) (`STH_policy.999`)
- depth 9: [Galactic Politics](https://www.stnewhorizons.org/ai/events/STH_policy.10.md) (`STH_policy.10`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.150.md) (`theFederation.150`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.151.md) (`theFederation.151`)
- depth 12: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.34.md) (`STH_tomed.34`)
- depth 13: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.32.md) (`STH_tomed.32`)
- depth 14: [The Treaty of Algeron](https://www.stnewhorizons.org/ai/events/STH_tomed.31.md) (`STH_tomed.31`) <- **this event**

## Flags set by this event

`federation_tomed_algeron_accept_all`, `federation_tomed_algeron_cloak_banned`, `federation_tomed_algeron_cloak_rejectcloak_reparations`, `federation_tomed_algeron_reparations`, `romulan_tomed_algeron_accept_all`, `romulan_tomed_algeron_ufp_cloak_banned`, `romulan_tomed_algeron_ufp_cloak_banned_reparations`, `romulan_tomed_algeron_ufp_reparations_only`, `romulans_tomed_algeron_cloak_rejectcloak_reparations`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
