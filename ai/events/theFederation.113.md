# Federation Membership

- **Type:** Event
- **ID:** `theFederation.113`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.113](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.113)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Federation Membership (text key `theFederation.113.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_federation_mechanics.txt`

## Description

As our continued association with the United Federation of Planets continues to grow and as expected diplomats from both sides have been discussing around whether we would look to join the ranks of the Federation as a Member World.

## Options (2)

1. Begin Membership Journey.
2. Reject Membership.

## Option 1 of 2: Begin Membership Journey.

Button text key: `theFederation.113.a`

### Effects

- *Log: "\[This.GetName\] Accepts UFP"*
- **Target "united federation of planets":**
  - Trigger event [theFederation.115](https://www.stnewhorizons.org/ai/events/theFederation.115.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 75`
- **More likely (x1.5)** if Is Xenophile
- **Less likely (x0.5)** if Is Xenophobe
- **More likely (x10)** if Country flag *"federation_founder"* is set
- **More likely (x10)** if Has Ai Personality: Federation Builders
- **More likely (x2)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":"pathetic"}\]
- Factor 1 if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":"inferior"}\]
- **Less likely (x0.5)** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":"equivalent"}\]
- **Blocked** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":"superior"}\]
- **Blocked** if
  - Relative power: \[{"who":"from"},{"category":"all"},{"value":"overwhelming"}\]
- **Less likely (x0.75)** if Country flag *"significant_power"* is set
- Factor 1 if Country flag *"sth_minor_country"* is set
- **Blocked** if
  - **Opinion Level:**
    - Who: From
    - Level: Terrible
- **Less likely (x0.5)** if
  - **Opinion Level:**
    - Who: From
    - Level: Poor
- Factor 1 if
  - **Opinion Level:**
    - Who: From
    - Level: Neutral
- **More likely (x1.5)** if
  - **Opinion Level:**
    - Who: From
    - Level: Good
- **More likely (x2)** if
  - **Opinion Level:**
    - Who: From
    - Level: Excellent
- **More likely (x4.5)** if Country flag *"denobulan_unity"* is set
- **More likely (x2.5)** if Country flag *"betazoid_houses"* is set
- **More likely (x2.5)** if Country flag *"trill_republic"* is set
- **More likely (x2.5)** if Country flag *"bolian_league"* is set
- **More likely (x2.5)** if Country flag *"benzarian_commonwealth"* is set
- **More likely (x2.5)** if Country flag *"saurian_league"* is set
- **More likely (x5.5)** if Country flag *"rigellian_consortium"* is set
- **More likely (x5.5)** if Country flag *"caitian_union"* is set
- **More likely (x2.5)** if Country flag *"bajoran_republic"* is set
- **More likely (x10)** if Country flag *"coppelius_council"* is set

### Triggers events

- [Federation Membership Accepted](https://www.stnewhorizons.org/ai/events/theFederation.115.md) (`theFederation.115`)

## Option 2 of 2: Reject Membership.

Button text key: `theFederation.113.b`

### Effects

- *Log: "\[This.GetName\] Rejects UFP"*
- ***Behind the scenes:***
  - Set country flag *"federation_membership_fail_cooldown"* (10 years)
- **Target "united federation of planets":**
  - Trigger event [theFederation.114](https://www.stnewhorizons.org/ai/events/theFederation.114.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 75`
- **Less likely (x0.5)** if Is Xenophile
- **More likely (x1.5)** if Is Xenophobe
- **More likely (x1.25)** if Country flag *"significant_power"* is set
- **More likely (x1.5)** if
  - **Opinion Level:**
    - Who: From
    - Level: Terrible
- **More likely (x1.25)** if
  - **Opinion Level:**
    - Who: From
    - Level: Poor
- **More likely (x5.5)** if Country flag *"klingon_empire"* is set
- **More likely (x5.5)** if Country flag *"romulan_star_empire"* is set
- **More likely (x6.75)** if Country flag *"the_dominion"* is set
- **More likely (x2.5)** if Country flag *"cardassian_union"* is set
- **More likely (x2.5)** if Country flag *"kzinti_empire"* is set
- **More likely (x2.5)** if Country flag *"gorn_empire"* is set

### Triggers events

- [Federation Membership Declined](https://www.stnewhorizons.org/ai/events/theFederation.114.md) (`theFederation.114`)

### Flags set

`federation_membership_fail_cooldown`

## Triggered By (1)

Events that fire this event:

- [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.112.md) (`theFederation.112`) - via option 1 "Begin negotiations with the \[candidate1.GetName\].", option 2 "Begin negotiations with the \[candidate2.GetName\].", option 3 "Begin negotiations with the \[candidate3.GetName\].", option 4 "Begin negotiations with the \[candidate4.GetName\].", option 5 "Begin negotiations with the \[candidate5.GetName\]."

## Triggers (2)

Events this event fires:

- [Federation Membership Declined](https://www.stnewhorizons.org/ai/events/theFederation.114.md) (`theFederation.114`) - from option 2
- [Federation Membership Accepted](https://www.stnewhorizons.org/ai/events/theFederation.115.md) (`theFederation.115`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 12.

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
- depth 9: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)
- depth 10: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.90.md) (`theFederation.90`)
- depth 11: [\[Root.GetSpecialCountryAdjective\] Council](https://www.stnewhorizons.org/ai/events/theFederation.112.md) (`theFederation.112`)
- depth 12: [Federation Membership](https://www.stnewhorizons.org/ai/events/theFederation.113.md) (`theFederation.113`) <- **this event**

## Flags set by this event

`federation_membership_fail_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
