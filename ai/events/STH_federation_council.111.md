# Federation Council Session

- **Type:** Event
- **ID:** `STH_federation_council.111`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.111](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.111)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation Council Session (text key `STH_federation_council.111.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Greetings President, I am \[ufp_war_peace.GetName\] leader of the pro-peace faction within the Federation Council. We have won the vote and we cannot provide an additional offensive bonus in this war, which is costing the lives of many of our brave officers.

We have agreed on a small defensive bonus to help ensure our forces can protect our brave citizens.

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- **If the following is true:**
  - Target "ufp war member" exists
- **Then do:**
  - **Pick a random country:**
    - **Where:**
      - Country flag *"ufp_war_member"* is set
    - Remember this as target *"ufp_council_member"*
- **Otherwise:**
  - **Pick a random country:**
    - **Where:**
      - Has **Fanatic Pacifist** ethic
      - Has **Pacifist** ethic
      - Has **Egalitarian** ethic
      - Has **Fanatic Egalitarian** ethic
    - Remember this as target *"ufp_council_member"*

## Options (2)

1. Accept the Support.
2. Reject the Support.

## Option 1 of 2: Accept the Support.

Button text key: `STH_federation_council.111.a`

### Requires

The option can only be picked if:

- Has Unity: Amount: more than 199
- Has Influence: Amount: more than 99

### Effects

- Gain Unity -200, Influence -100
- Set country flag *"federation_council_country_cooldown"* (60 days)
- Apply modifier **"Federation Defensive War Effort"** for 360 days
- **Every Subject:**
  - **Where:**
    - Has **Fanatic Pacifist** ethic OR Has **Pacifist** ethic
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "united federation of planets"
      - **Target:**
        - Is the same as The root scope
    - -10 Add Loyalty

### Flags set

`federation_council_country_cooldown`

## Option 2 of 2: Reject the Support.

Button text key: `STH_federation_council.111.b`

### Effects

- Set country flag *"federation_council_country_cooldown"* (60 days)
- **Every Subject:**
  - **Where:**
    - Has **Fanatic Militarist** ethic OR Has **Militarist** ethic
  - **Random Agreement:**
    - **Where:**
      - **The owner:**
        - Is the same as Target "united federation of planets"
      - **Target:**
        - Is the same as The root scope
    - +10 Add Loyalty

### Flags set

`federation_council_country_cooldown`

## Triggered By (1)

Events that fire this event:

- [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.102.md) (`STH_federation_council.102`) - via option 6 "Request War Support."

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
- depth 10: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.111.md) (`STH_federation_council.111`) <- **this event**

## Flags set by this event

`federation_council_country_cooldown`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
