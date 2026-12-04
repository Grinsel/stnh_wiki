# Rid Member World of Crime

- **Type:** Event
- **ID:** `theFederation.1212`
- **Listed in:** [Events > theFederation](https://www.stnewhorizons.org/ai/events/groups/thefederation.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1212](https://www.stnewhorizons.org/events.html?namespace=theFederation&selectedEvent=theFederation.1212)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `theFederation` (faction: federation, category: misc, 119 events)
- **Title:** Rid Member World of Crime (text key `theFederation.1212.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_mechanics.txt`

## Description

Greetings \[Root.GetLeaderTitle\] \[Root.GetLeaderName\], I am \[selected_member_world.leader.GetName\] from \[selected_member_world.GetName\] our capital \[selected_member_world.capital_scope.GetName\] has become a haven for the criminal underworld, sponsored by those from \[target_branch_office_owner.GetName\] who would look to profit from our suffering. We implore the aid of Starfleet to resolve this situation.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **Target "selected member world":**
  - **The capital planet:**
    - **Branch Office Owner:**
      - Remember this as target *"target_branch_office_owner"*

## Options (3)

1. Send a Starship.
2. Send the Army.
3. Back.

## Option 1 of 3: Send a Starship.

Button text key: `theFederation.1212.a`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 499
- Has Unity: Amount: more than 199

### Effects

- Gain Influence -500, Unity -200
- **Enable special project:**
  - Name: Investigate Crime on Member World
  - Location: Event Target:Selected Member World.Capital Scope
- Set country flag *"member_world_sent_admiral"*

### Flags set

`member_world_sent_admiral`

## Option 2 of 3: Send the Army.

Button text key: `theFederation.1212.b`

### Requires

The option can only be picked if:

- Has Influence: Amount: more than 499
- Has Unity: Amount: more than 199

### Effects

- Gain Influence -500, Unity -200
- **Enable special project:**
  - Name: Investigate Crime on Member World
  - Location: Event Target:Selected Member World.Capital Scope
- Set country flag *"member_world_sent_general"*

### Flags set

`member_world_sent_general`

## Option 3 of 3: Back.

Button text key: `theFederation.170.f`

### Effects

- ***Behind the scenes:***
  - Trigger event [STH_federation_council.102](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md)
- **For every country:**
  - **Where:**
    - Country flag *"selected_member_world"* is set
  - Remove country flag *"selected_member_world"*

### Triggers events

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`)

## Triggered By (1)

Events that fire this event:

- [Manage Member World](https://www.stnewhorizons.org/ai/events/theFederation.1201.md) (`theFederation.1201`) - via option 8 "Remove Branch Offices."

## Triggers (1)

Events this event fires:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - from option 3

## Event Chain

Part of a chain of 1,079 events linked by triggering. Chain start: [`STH_tng.6`](https://www.stnewhorizons.org/ai/events/STH_tng.6.md); this event is at depth 10.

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
- depth 10: [Rid Member World of Crime](https://www.stnewhorizons.org/ai/events/theFederation.1212.md) (`theFederation.1212`) <- **this event**

## Flags set by this event

`member_world_sent_admiral`, `member_world_sent_general`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
