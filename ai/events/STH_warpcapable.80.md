# Federation Membership

- **Type:** Event
- **ID:** `STH_warpcapable.80`
- **Listed in:** [Events > STH_warpcapable](https://www.stnewhorizons.org/ai/events/groups/sth-warpcapable.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.80](https://www.stnewhorizons.org/events.html?namespace=STH_warpcapable&selectedEvent=STH_warpcapable.80)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_warpcapable` (faction: generic, category: war, 49 events)
- **Title:** Federation Membership (text key `STH_warpcapable.80.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Picture:** `sth_GFX_evt_federationCouncil` ([image](https://www.stnewhorizons.org/pictures/federationCouncil.webp))
- **Source file:** `STH_warp_capable_mechanics.txt`

## Description

The Federation of Planets has approached us, offering us the chance to join the great alliance that is the United Federation of Planets and take our place amongst the worlds of the galaxy.

## Options (2)

1. Begin Membership Journey.
2. Reject Membership.

## Option 1 of 2: Begin Membership Journey.

Button text key: `theFederation.113.a`

### Effects

- *Log: "\[This.GetName\] Accepts UFP"*
- **Target "united federation of planets":**
  - Trigger event [STH_warpcapable.82](https://www.stnewhorizons.org/ai/events/STH_warpcapable.82.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 10`
- **More likely (x4.5)** if Is Xenophile
- **More likely (x4.5)** if Is Egalitarian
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
- **More likely (x10)** if Country flag *"coridian_alliance"* is set
- **More likely (x10)** if Country flag *"ktarian_coalition"* is set
- **More likely (x2)** if Country flag *"republic_of_axanar"* is set
- **More likely (x2.5)** if Country flag *"pacifican_selkie_alliance"* is set
- **More likely (x2.5)** if Country flag *"xahean_council"* is set

### Triggers events

- [Federation Membership Accepted](https://www.stnewhorizons.org/ai/events/STH_warpcapable.82.md) (`STH_warpcapable.82`)

## Option 2 of 2: Reject Membership.

Button text key: `theFederation.113.b`

### Effects

- *Log: "\[This.GetName\] Rejects UFP"*
- ***Behind the scenes:***
  - Set country flag *"federation_membership_fail_cooldown"* (10 years)
- **Target "united federation of planets":**
  - Trigger event [STH_warpcapable.81](https://www.stnewhorizons.org/ai/events/STH_warpcapable.81.md) after 2 days

### AI weight

How likely an AI empire is to pick this option (ai_chance; factors multiply, factor 0 = never):

- `factor = 4`
- **Less likely (x0.5)** if Is Xenophile
- **More likely (x1.5)** if Is Xenophobe
- **More likely (x1.5)** if
  - **Opinion Level:**
    - Who: From
    - Level: Terrible
- **More likely (x1.25)** if
  - **Opinion Level:**
    - Who: From
    - Level: Poor

### Triggers events

- [Federation Membership Declined](https://www.stnewhorizons.org/ai/events/STH_warpcapable.81.md) (`STH_warpcapable.81`)

### Flags set

`federation_membership_fail_cooldown`

## Triggered By (1)

Events that fire this event:

- [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`) - via option 3 "The United Federation of Planets would welcome you as a member.", option 5 "Join the Cardassian Union for a stronger future.", option 7 "Imagine the profit that could be made if you were to join us in an economic union.", option 9 "The Romulan Star Empire can offer you protection and power."

## Triggers (2)

Events this event fires:

- [Federation Membership Declined](https://www.stnewhorizons.org/ai/events/STH_warpcapable.81.md) (`STH_warpcapable.81`) - from option 2
- [Federation Membership Accepted](https://www.stnewhorizons.org/ai/events/STH_warpcapable.82.md) (`STH_warpcapable.82`) - from option 1

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 13.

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
- depth 10: [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`)
- depth 11: [The Barzan Wormhole](https://www.stnewhorizons.org/ai/events/STH_warpcapable.50.md) (`STH_warpcapable.50`)
- depth 12: [Warp-Capable Species Contact](https://www.stnewhorizons.org/ai/events/STH_warpcapable.5.md) (`STH_warpcapable.5`)
- depth 13: [Federation Membership](https://www.stnewhorizons.org/ai/events/STH_warpcapable.80.md) (`STH_warpcapable.80`) <- **this event**

## Flags set by this event

`federation_membership_fail_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
