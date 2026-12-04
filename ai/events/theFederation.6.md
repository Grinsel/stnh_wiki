# The United Federation of Planets

- **Type:** Event
- **ID:** `theFederation.6`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.6](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.6)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** The United Federation of Planets (text key `theFederation.6.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationSigned` ([image](https://www.stnewhorizons.org/pictures/federationSigned.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description (2 variants)

The event text has 2 variants; a variant with a condition is only used when its condition is met.

## Description variant 1 of 2

Developer Note:

The other Federation Founders are now a special class of 'Member World' vassal under your nation, which will aid your fleets in times of war.

The Federation Council mechanic has now been unlocked. Once every two years the Federation Council will allow players to integrate new members, reach out to neighbours diplomatically or engage in research specialisation focuses.

**Condition** (this text is used if):

- **None of these:**
  - Is a Vulcan story empire
  - Country flag *"andorian_empire"* is set
  - Country flag *"tellarian_technocracy"* is set

## Description variant 2 of 2

Developer Note:

The other Federation Founders are now a special class of 'Member World' vassal under your nation, which will aid the Federations fleets in times of war.

The Federation Council mechanic has now been unlocked. Once every two years the Federation Council will allow players to integrate new members, reach out to neighbours diplomatically or engage in research specialisation focuses. Furthermore it must now be decided which types of starships to use.

**Condition** (this text is used if):

- Is a Vulcan story empire OR Country flag *"andorian_empire"* is set OR Country flag *"tellarian_technocracy"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Pick a random country:**
  - **Where:**
    - Country flag *"united_federation_of_planets"* is set
  - Remember this as target *"ufp1"*
- Apply modifier **"Federation Formation"** for -1 days
- Apply modifier **"The United Federation of Planets"**
- **For every country:**
  - Remove country flag *"considering_federation"*
  - Remove country flag *"wants_federation"*
  - Remove country flag *"not_wants_federation"*
  - Remove country flag *"federation_leader"*

## Options (3)

1. Understood.
2. Keep existing designs.
3. Proceed with Starfleet designs.

## Option 1 of 3: Understood.

Button text key: `theFederation.6.a`

### Shows if

The option is only shown if:

- Is United Earth Ufp: **yes**

## Option 2 of 3: Keep existing designs.

Button text key: `theFederation.6.b`

### Shows if

The option is only shown if:

- Is player-controlled
- **Not:** Is United Earth Ufp:

### Effects

- **If the following is true:**
  - Is a Vulcan story empire
- **Then do:**
  - Set Graphical Culture: Vulcan 01
  - Set country flag *"ufp_kept_own_ships"*
- **If the following is true:**
  - Country flag *"andorian_empire"* is set
- **Then do:**
  - Set Graphical Culture: Andorian 01
  - Set country flag *"ufp_kept_own_ships"*
- **If the following is true:**
  - Country flag *"tellarian_technocracy"* is set
- **Then do:**
  - Set Graphical Culture: Tellarite 01
  - Set country flag *"ufp_kept_own_ships"*

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 0`

### Flags set

`ufp_kept_own_ships`

## Option 3 of 3: Proceed with Starfleet designs.

Button text key: `theFederation.6.e`

### Shows if

The option is only shown if:

- **Not:** Is United Earth Ufp:

### Effects

- Set Graphical Culture: In Federation
- ***Behind the scenes:***
  - Set country flag *"switched_to_fed_gfx_culture"*
  - Set Graphical Culture: In Federation
  - Add Appropriate Fed Ship Techs: **yes**
  - Remove country flag *"generic_ent"*
  - Remove country flag *"generic_tos"*
  - Remove country flag *"generic_tmp"*
  - **Give Technology:**
    - Tech: Emmette-Type Frigate
  - **Give Technology:**
    - Tech: Starfleet Design Principles
  - **Give Technology:**
    - Tech: Dummy AI Tech
    - Message: **no**
  - **Give Technology:**
    - Tech: Light Cruiser Blueprints
  - **If the following is true:**
    - Global flag *"nx_tech_delphic_expanse"* is set
  - **Then do:**
    - **Give Technology:**
      - Tech: The NX Project
  - **If the following is true:**
    - Enterprise Era: **yes**
  - **Then do:**
    - Set country flag *"starfleet_ent"*
  - **If the following is true:**
    - Franklin Era: **yes**
  - **Then do:**
    - Set country flag *"starfleet_franklin"*
  - **If the following is true:**
    - Original Series Era: **yes**
  - **Then do:**
    - Set country flag *"starfleet_tos"*
  - **If the following is true:**
    - Discovery Era: **yes**
  - **Then do:**
    - Set country flag *"starfleet_discovery"*
  - **If the following is true:**
    - Kelvin Era: **yes**
  - **Then do:**
    - Set country flag *"starfleet_kelvin"*
  - **If the following is true:**
    - Wrath Of Khan Era: **yes**
  - **Then do:**
    - Set country flag *"starfleet_tmp"*
- Trigger event [STH_fix.192](https://www.stnewhorizons.org/ai/events/STH_fix.192.md) after 3 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 1000`

### Triggers events

- [`STH_fix.192`](https://www.stnewhorizons.org/ai/events/STH_fix.192.md)

### Flags set

`starfleet_discovery`, `starfleet_ent`, `starfleet_franklin`, `starfleet_kelvin`, `starfleet_tmp`, `starfleet_tos`, `switched_to_fed_gfx_culture`

## After Effects

Executed after the player has picked an option (whichever it is):

- Trigger event [sth_q_events.6000](https://www.stnewhorizons.org/ai/events/sth_q_events.6000.md) after 3 days

## Triggered By (4)

Events that fire this event:

- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.5.md) (`theFederation.5`) - via option 1 "The birth of a federation."
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.9.md) (`theFederation.9`) - via option 1 "The birth of a federation."
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`) - via option 1 "The birth of a federation."
- [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.11.md) (`theFederation.11`) - via option 1 "The birth of a federation."

## Triggers (2)

Events this event fires:

- [`STH_fix.192`](https://www.stnewhorizons.org/ai/events/STH_fix.192.md) - from option 3
- [Federation? Whoop-ti-doo!](https://www.stnewhorizons.org/ai/events/sth_q_events.6000.md) (`sth_q_events.6000`) - from the event's own effects (not a specific option)

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 18.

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
- depth 9: [The Q Continuum](https://www.stnewhorizons.org/ai/events/sth_start.1001.md) (`sth_start.1001`)
- depth 10: [An invitation to join the peace summit at Babel One](https://www.stnewhorizons.org/ai/events/STH_babel.11.md) (`STH_babel.11`)
- depth 11: [`STH_babel.30`](https://www.stnewhorizons.org/ai/events/STH_babel.30.md)
- depth 12: [`STH_babel.31`](https://www.stnewhorizons.org/ai/events/STH_babel.31.md)
- depth 13: [`STH_babel.32`](https://www.stnewhorizons.org/ai/events/STH_babel.32.md)
- depth 14: [The Coalition of Planets Formed](https://www.stnewhorizons.org/ai/events/STH_babel.13.md) (`STH_babel.13`)
- depth 15: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.1.md) (`theFederation.1`)
- depth 16: [`theFederation.1004`](https://www.stnewhorizons.org/ai/events/theFederation.1004.md)
- depth 17: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.10.md) (`theFederation.10`)
- depth 18: [The United Federation of Planets](https://www.stnewhorizons.org/ai/events/theFederation.6.md) (`theFederation.6`) <- **this event**

## Flags set by this event

`starfleet_discovery`, `starfleet_ent`, `starfleet_franklin`, `starfleet_kelvin`, `starfleet_tmp`, `starfleet_tos`, `switched_to_fed_gfx_culture`, `ufp_kept_own_ships`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
