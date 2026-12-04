# Federation Council Session

- **Type:** Event
- **ID:** `STH_federation_council.27`
- **Listed in:** [Events > STH_federation_council](https://www.stnewhorizons.org/ai/events/groups/sth-federation-council.md)
- **Interactive wiki page:** [https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.27](https://www.stnewhorizons.org/events.html?namespace=STH_federation_council&selectedEvent=STH_federation_council.27)

## Properties

- **Event type:** Country (`country_event`)
- **Namespace:** `STH_federation_council` (faction: federation, category: misc, 38 events)
- **Title:** Federation Council Session (text key `STH_federation_council.27.name`)
- **Triggered only:** Yes (fires only when another event, effect or on_action calls it)
- **Hidden:** No (shows an event window)
- **Fires only once:** No
- **Diplomatic:** Yes (diplomatic event window)
- **Picture:** `federation_council_room`
- **Source file:** `STH_federation_council_mechanics.txt`

## Description

Greetings \[Root.GetRulerTitle\] \[Root.GetRulerName\], we would like to take some time to discuss the ongoing plans to bring \[fed_auth_state.GetName\] into the United Federation of Planets, the rights of all members of this great union is at the core of our egalitarian beliefs and we find it hard to understand what \[fed_auth_state.GetName\] will bring to the table or how they will fit into the federation family.

Please help us understand.

## Trigger Conditions

The event can only fire if:

- **Not:** Country flag *"ufp_council_discussions"* is set
- Country flag *"united_federation_of_planets"* is set
- **For any country where:**
  - Has **Egalitarian** ethic OR Has **Fanatic Egalitarian** ethic
  - Country flag *"united_federation_of_planets_member"* is set OR Country type is **Ufp Member World**
- **FromFrom:**
  - Has Ufp Membership Situation Stage 1: OR Has Ufp Membership Situation Stage 2:
  - Situation Progress: more than 100
- **From:**
  - Has **Authoritarian** ethic OR Has **Fanatic Authoritarian** ethic
  - Country flag *"federationAccessionState"* is set
  - **Not:** Country flag *"federation_integration_objection_cooldown"* is set

## Immediate Effects

Executed as soon as the event fires, before the player picks an option:

- Set country flag *"ufp_council_discussions"*
- **Pick a random country:**
  - **Where:**
    - Has **Egalitarian** ethic OR Has **Fanatic Egalitarian** ethic
    - Country flag *"united_federation_of_planets_member"* is set OR Country type is **Ufp Member World**
  - Set country flag *"fed_concerned_state"*
  - Remember this as target *"fed_concerned_state"*
  - **The leader:**
    - Remember this as target *"fed_concerned_state_leader"*
- **From:**
  - Set country flag *"federation_integration_objection_cooldown"* (2000 days)
  - Remember this as target *"fed_auth_state"*
  - **The leader:**
    - Remember this as target *"fed_auth_state_leader"*

## Options (3)

1. The Federation values welcome and embrace all.
2. We shall arrange a conference between both sides.
3. This is not your concern.

## Option 1 of 3: The Federation values welcome and embrace all.

Button text key: `STH_federation_council.27.a`

### Shows if

The option is only shown if:

- Has Influence: Amount: at least 100

### Effects

- Medium Fixed Influence Cost: **yes**
- **Response text:** We remain skeptical and wary but we will trust your judgement for now. We hope that you are right \[Root.GetRulerTitle\] \[Root.GetRulerName\].
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_concerned_state"* is set
  - Apply opinion modifier *"opinion_ufp_member_concern_min"* towards The root scope

## Option 2 of 3: We shall arrange a conference between both sides.

Button text key: `STH_federation_council.27.b`

### Shows if

The option is only shown if:

- Has Influence: Amount: at least 50

### Effects

- Small Fixed Influence Cost: **yes**
- Trigger event [STH_federation_council.28](https://www.stnewhorizons.org/ai/events/STH_federation_council.28.md) after 3 days
- **FromFrom:**
  - Set Situation Locked: **yes**

### Triggers events

- [Federation Diplomatic Escort](https://www.stnewhorizons.org/ai/events/STH_federation_council.28.md) (`STH_federation_council.28`)

## Option 3 of 3: This is not your concern.

Button text key: `STH_federation_council.27.c`

### Effects

- **Response text:** We remain skeptical and wary but we will trust your judgement for now. We hope that you are right \[Root.GetRulerTitle\] \[Root.GetRulerName\].
- **Pick a random country:**
  - **Where:**
    - Country flag *"fed_concerned_state"* is set
  - Apply opinion modifier *"opinion_ufp_member_concern_major"* towards The root scope

## Triggers (1)

Events this event fires:

- [Federation Diplomatic Escort](https://www.stnewhorizons.org/ai/events/STH_federation_council.28.md) (`STH_federation_council.28`) - from option 2

## Event Chain

Part of a chain of 2 events linked by triggering. Chain start: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.27.md) (`STH_federation_council.27`) (this event); this event is at depth 0.

All members in chain order (start first, then along "triggers" links; depth = link steps from the start):

- depth 0: [Federation Council Session](https://www.stnewhorizons.org/ai/events/STH_federation_council.27.md) (`STH_federation_council.27`) <- **this event**
- depth 1: [Federation Diplomatic Escort](https://www.stnewhorizons.org/ai/events/STH_federation_council.28.md) (`STH_federation_council.28`)

## Flags set by this event

`fed_concerned_state`, `federation_integration_objection_cooldown`, `ufp_council_discussions`

---

[Events index](https://www.stnewhorizons.org/ai/events/index.md) | [All areas](https://www.stnewhorizons.org/ai/index.md)
